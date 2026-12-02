// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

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
    kicker: "第 6 章", title: "Teatro y poesía del siglo XX", sub: "舞台、敘事謠曲與分裂的自我",
    body: `
<p class="lede">課程的第 6 單元收錄 ${W.storni.year} 年至 ${W.morejon.year} 年間寫成的八部作品,從馬德里、格拉納達到哈瓦那、聖胡安和布宜諾斯艾利斯:兩部戲劇與六首詩。它們來自一個充滿前衛運動、內戰、獨裁與革命的世紀。</p>
<p>圖沿著一條線走過這個世紀,把每部作品釘在寫成的地方。在西班牙,1920 年代的詩人(後來稱為 <i>Generación del 27</i>)把民謠等西班牙古老形式,與前衛運動(<i>las vanguardias</i>)驚人的意象結合。Federico García Lorca 是其中之一。西班牙內戰(${M.WAR[0]}–${M.WAR[1]} 年)結束了那個世界:Lorca 在 ${M.LORCA_DIED} 年於格拉納達附近被槍殺,距他完成 <i>La casa de Bernarda Alba</i> 才數週。在加勒比海,Nicolás Guillén 與後來的 Nancy Morejón 把古巴歷史中非洲的那一半寫進詩裡;${M.REVOLUTION} 年,古巴革命奪取政權。女詩人(阿根廷的 Alfonsina Storni、波多黎各的 Julia de Burgos)則質疑社會為她們寫好的角色。</p>
<p>指定書單上的作品:Lorca 的 <i>La casa de Bernarda Alba</i> 與“Prendimiento de Antoñito el Camborio en el camino de Sevilla”;Osvaldo Dragún 的 <i>El hombre que se convirtió en perro</i>;Pablo Neruda 的“Walking around”;Guillén 的“Balada de los dos abuelos”;Morejón 的“Mujer negra”;Burgos 的“A Julia de Burgos”;Storni 的“Peso ancestral”。</p>
<p>貫穿它們的主題是 CED 的:<i>la construcción del género</i>(性別的建構)與 <i>el sistema patriarcal</i>;<i>las sociedades en contacto</i>(相互接觸的社會);<i>las relaciones de poder</i>(權力);<i>la dualidad del ser</i>(分裂的自我)。戲劇帶來它們自己的術語:<i>acotaciones</i>(舞台指示)、<i>público</i>(觀眾)、<i>acto</i>、<i>tragedia</i>、<i>las tres unidades</i>(三一律)。</p>
`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "地圖與世紀上的八部作品",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "一屋子的女人、母親的統治,與榮譽的代價",
    body: `
<p class="lede">Lorca 於 ${M.LORCA_DIED} 年 6 月完成 <i>La casa de Bernarda Alba</i>,這是一部 ${M.ACTS} 幕的悲劇,副標題為“drama de mujeres en los pueblos de España”,兩個月後他就被殺了。它在 ${M.PREMIERE} 年於布宜諾斯艾利斯首演。(這部戲仍在版權期內,所以這裡只作描述,不引用。)</p>
<p>情節很簡單。在第二任丈夫的葬禮之後,${M.BERNARDA_AGE} 歲的 Bernarda 把自己和 5 個未婚的女兒關在屋裡,守 ${M.MOURNING_YEARS} 年的喪(<i>luto</i>)。長女 Angustias(${M.DAUGHTERS[0][1]} 歲)繼承了父親的錢,所以村裡的年輕人 Pepe el Romano 要娶她。但他在夜裡到最小的女兒 Adela(${M.DAUGHTERS[4][1]} 歲)的窗前追求她。同樣愛著他的 Martirio 在一旁看著。當 Adela 違抗母親、折斷了她的手杖,Bernarda 朝 Pepe 開槍;Martirio 說他死了;Adela 上吊自盡。Bernarda 下令讓女兒穿上處女的衣裳下葬,並以要求沉默作為全劇的結尾。</p>
<p>把它當作戲劇來讀。<b>場景</b>從不改變:一棟屋子、它的白牆、它裝了鐵窗的窗戶。Lorca 貼近 <i>las tres unidades</i>(一個地點、短短的時間、一個行動),所以觀眾和這些女人一起被關在裡面。男人從不出場:Pepe el Romano 只被人談論,是牆外的一種存在。舞台指示(<i>acotaciones</i>)與物件成了<b>象徵</b>:Bernarda 的手杖(<i>el bastón</i>)象徵她的權威,Adela 的綠衣象徵慾望與反抗,第三幕中踢著牆的種馬象徵這棟屋子容納不下的激情。</p>
<p>主題是 CED 的 <i>sistema patriarcal</i> 與 <i>construcción del género</i>:一位女人把男性榮譽守則的規矩強加在自己的女兒身上,最在意的是鄰居會怎麼說(<i>la imagen pública y la imagen privada</i>)。它的 <i>falla trágica</i>(悲劇性缺陷)是 Bernarda 的驕傲;它的最後一句是她的命令:“¡Silencio!”</p>
${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}
`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "白色的屋子與門口的女兒",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "Dragún 為演員寫的故事:貧窮把一個人變成一隻狗",
    body: `
<p class="lede">阿根廷劇作家 Osvaldo Dragún 把 <i>El hombre que se convirtió en perro</i> 寫成他的 <i>Historias para ser contadas</i>(${W.dragun.year})之一,那是要“講述”的短劇。(有版權:在此作描述。)</p>
<p>首先要看的是它的形式。有 ${M.ACTORS} 位表演者,三位男演員和一位女演員;他們走上空曠的舞台,告訴觀眾他們要講一個故事。他們輪流扮演所有角色,在我們面前換角色:那個男人、他的妻子、老闆們、守夜人、敘事者。沒有任何東西假裝是真的。CED 在此的術語是 <i>personaje</i>、<i>ambiente</i>、<i>acotaciones</i>、<i>público</i>、<i>diálogo</i>、<i>ironía</i>、<i>sátira</i> 與 <i>hipérbole</i>。</p>
<p>故事:一個人找工作,找不到,直到一間工廠提供他一份工作:當它那隻死掉的看門狗。他接受了,因為家裡需要錢,而這份工資還是少得活不下去。他睡在狗屋裡,習慣吃骨頭,學會四肢著地走路和吠叫,漸漸地再也無法成為別的什麼。最後他無法面對懷孕的妻子,吠叫著跑開。</p>
<p>這部戲屬於<b>荒謬劇場</b>(<i>teatro del absurdo</i>):以平淡、日常的邏輯講述一件不可能的事。誇大(<i>hipérbole</i>)正是重點。真的變成一條狗,就是 Dragún 展示一份貶低人的工作與對貧窮的恐懼對人所做的事。老闆們的客氣是 <i>ironía</i>;整體是對一個重工作而輕工作者的社會的 <i>sátira</i>。CED 把它與 <i>las divisiones socioeconómicas</i> 和 <i>las relaciones de poder</i> 這些主題配對,並與 <i>Lazarillo de Tormes</i> 比較,那是另一個關於飢餓與主人的故事。</p>
${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}
`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "一個男人、一間狗屋,與講述它的演員",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "Lorca 的吉普賽敘事謠曲:一個驕傲的人在路上被捕",
    body: `
<p class="lede"><i>Romancero gitano</i>(${W.lorca1.year})用古老的敘事歌謠形式 <i>romance</i> 重述安達魯西亞的羅姆人(<i>gitanos</i>),卻帶著中世紀歌手絕不會造出的意象。這一首獻給女演員 Margarita Xirgu,講述一次逮捕。</p>
${poem(M.ROMANCE, "費德里科·加西亞·洛爾卡，“Prendimiento de Antoñito el Camborio en el camino de Sevilla”，<i>Romancero gitano</i>（1928）")}
<p>故事是 <i>romance</i> 的典型:從中間開始(<i>in medias res</i>),在路上,有一個名字、一個家族(“hijo y nieto de Camborios”)與一根柳條杖。Antonio 優雅、悠閒而驕傲:他把檸檬扔進河裡,直到河水變成金色。然後,“bajo las ramas de un olmo”,鄉村憲兵把他“codo con codo”,雙臂綁住帶走。當他再度回到詩中時,他已經“sin vara de mimbre / entre los cinco tricornios”。</p>
<p>第三段由誰說話,詩中沒有說清:是嘲笑他的憲兵,是他族人的聲音,還是詩人。無論如何,它指責 Antonio 不是真正的 Camborio,真正的 Camborio 會反抗(“una fuente / de sangre con cinco chorros”)。“¡Se acabaron los gitanos / que iban por el monte solos!” 哀悼一個更自由、更古老的世界;“tiritando bajo el polvo”的刀,是它失去的勇氣。</p>
<p>主題是 CED 的 <i>las relaciones de poder</i> 與 <i>las sociedades en contacto</i>:戴著三角帽的國家,對抗一個邊緣的民族。結尾以反諷說出這一點:衛兵們“beben limonada todos”,而天空“reluce / como la grupa de un potro”,像 Antonio 所沒有的那樣自由。</p>
${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}
`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "通往塞維亞的路、榆樹與五名衛兵",
  },
  {
    kicker: "1.C", title: "romance 與它的聲音", sub: "八個音節,以及每個偶數行上同一個元音的聲音",
    body: `
<p class="lede"><i>romance</i> 是任意長度、八音節(<i>versos octosílabos</i>)的詩,偶數行用 <i>rima asonante</i>(半諧韻:從最後一個重音起的元音相同),奇數行不押韻(<i>verso blanco</i>)。它是西班牙最古老的民間形式,也是中世紀“Romance de la pérdida de Alhama”(第 1 單元)的形式。</p>
<p><b>像圖一樣數音節。</b>“${M.OCTO.syl.join('-')}”:${M.OCTO.syl.length}。最後的重音落在第 ${M.OCTO.stress} 個音節“-re-”,所以這一行是 <i>llano</i>,照字面計算。“${M.OCTO2.syl.join('-')}”也是 ${M.OCTO2.syl.length},因為“-jo y”連成一個音節:這是 <i>sinalefa</i>(跨越詞界的兩個元音發成一個)。</p>
<p><b>聽那個半諧韻。</b>偶數行以 Camborios, toros, garboso, ojos, redondos, oro, olmo, codo 結尾:全是重讀的 ó 然後 o(${M.ASSONANCE})。詩把這個聲音保持到最後一個字“potro”。奇數行(Heredia, mimbre, luna, bucles)則完全不押韻。</p>
<p>為什麼這對分析很重要:穩定的八音節節拍與反覆出現的 ó-o,讓這首詩有如被大聲唱出的古老敘事歌謠(<i>la tradición oral</i>),而它的意象卻是新的:一個“moreno de verde luna”的男人,一個“colgada a un hombro”的傍晚。這種民間形式與前衛隱喻的融合是 Lorca 的標記,也是任何要你指出時期的題目裡的一條線索。</p>
<p>這首詩的其他 CED 術語:<i>voz poética</i>(說話者)、<i>símbolo</i>、<i>imagen</i>、<i>alusión</i>、<i>ambigüedad</i>(是誰在嘲笑 Antonio?)、<i>verosimilitud</i>。</p>
`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "數 octosílabo;連起半諧韻",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "Neruda:一個厭倦做人的人",
    body: `
<p class="lede">智利的 Pablo Neruda 在他擔任海外領事的那些年寫下“Walking around”(收在 <i>Residencia en la tierra</i>,馬德里,${W.neruda.year} 年)。這首詩仍在版權期內;它著名的第一行是“Sucede que me canso de ser hombre.”</p>
<p>說話者走過一座城市:走進裁縫店和電影院,經過理髮店、醫院、矯形用品店、門口與窗戶。他所見的沒有一樣是美的,也沒有一樣是他的:城市呈現為一張待售物品的清單,以及沒有人在裡面的身體與衣服。他渴望暴力與逃離,隨著他的行走,意象越來越令人不安。</p>
<p>這些手法讓疏離可被感受。<b>自由詩</b>(<i>verso libre</i>):長長的、不押韻的詩行,像疲憊的步伐般移動。<b>首語重複</b>(<i>anáfora</i>):一行接一行都以同樣的“Sucede que…”開頭,所以詩一再重新開始卻哪裡也到不了。<b>列舉</b>(<i>enumeración</i>),沒有連詞(<i>asíndeton</i>)或連詞過多(<i>polisíndeton</i>),把事物堆疊起來。身體支離破碎的<b>超現實意象</b>(<i>imágenes</i>),顯示一個在現代城市中崩解的自我。</p>
<p>CED 的主題是 <i>la dualidad del ser</i> 與 <i>la construcción de la realidad</i>:自我在自己的身體和自己的城市裡成了陌生人。英文標題本身就是一條線索:說話者是個外國人,漫無目的地遊蕩。</p>
${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}
`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "一個人走過一條商店街",
  },
  {
    kicker: "2.A", title: "Guillén 與 Morejón:古巴的非洲人", sub: "兩位祖父,以及一個跨越世紀的女人",
    body: `
<p class="lede">兩首古巴詩把加勒比海的非洲根源放在它歷史的中心。兩首都仍在版權期內,所以在此作描述。</p>
<p><b>Nicolás Guillén,“Balada de los dos abuelos”(${W.guillen.year} 年)。</b>它以“Sombras que sólo yo veo”開頭:說話者身邊有兩位祖父,一位是非洲人,一位是西班牙人。每一位都用自己的意象描繪(一位是鼓、叢林與奴隸船的鎖鍊;另一位是盔甲、黃金與貿易),也有自己的痛苦。詩從他們征服與奴役的歷史,走到說話者把他們聚在一起的那一刻,他們擁抱並歌唱。古巴的 <i>mestizaje</i>(它混合的非洲與西班牙遺產)化成一個活生生的人。手法:<i>estribillo</i>(疊句)、<i>aliteración</i> 與 <i>elementos auditivos</i>(鼓聲)、<i>gradación</i>。</p>
<p><b>Nancy Morejón,“Mujer negra”(${W.morejon.year} 年)。</b>它的第一行“Todavía huelo la espuma del mar que me hicieron atravesar”,開啟了一段由一個“yo”講述的歷史,這個“yo”為世世代代的黑人女性發聲:被運過大西洋、被奴役、逃跑(<i>cimarrona</i>)到山中的自由聚落、在獨立戰爭中戰鬥,最後隨著革命從山區下來。曾被人擁有的聲音,終於成為自己土地與歷史的主人。手法:<i>verso libre</i>、<i>gradación</i>,聲音既是一個女人,也是許多女人。</p>
<p>CED 把它們歸在 <i>las sociedades en contacto</i> 與 <i>el tiempo y el espacio</i> 之下。比較時,看聲音(一個把兩位祖先結合起來的孫子;一個<i>就是</i>她祖先的女人)與時間(一次在歷史之外的相會;一場穿越歷史的行進)。</p>
`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "兩位祖父相會;一個女人攀上她的歷史",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "詩人對她的另一個自己說話",
    body: `
<p class="lede">波多黎各的 Julia de Burgos 在 <i>Poema en veinte surcos</i>(${W.burgos.year} 年)中發表了“A Julia de Burgos”。它仍在版權期內;它的第一行是“Ya las gentes murmuran que yo soy tu enemiga”。</p>
<p>這首詩是一個人的分裂,CED 稱之為 <i>desdoblamiento</i>(分身)。標題點出詩人,而說話者對“tú”說話:那是社會所見並認可的 Julia de Burgos,一位得體的淑女,屬於丈夫的妻子,為他人打扮、化妝,被別人會怎麼說所支配。說話者“yo”是她真正的自我,那位詩人:自由,不屬於任何人,由感受與思想構成。</p>
<p>結構是一個長長的<b>對照</b>(對立面的 <i>yuxtaposición</i>):幾乎每一行都把“tú eres…”與“yo…”對立起來。意象把一個冰冷的社會玩偶(捲了髮、化了妝)與一個赤裸而燃燒的自我對立。結尾時,兩者再也無法共存,說話者想像群眾起身,自己與他們一同前進,而“tú”被留在後面。</p>
<p>主題:<i>la dualidad del ser</i>、<i>la construcción del género</i> 與 <i>el sistema patriarcal</i>。語氣(<i>tono</i>)對“tú”是倔強而輕蔑的。CED 把這首詩與 Sor Juana 的“Hombres necios”(第 3 單元)、Storni 的“Peso ancestral”,以及 Borges 的“Borges y yo”(第 7 單元)比較,那是另一個一分為二的自我。</p>
${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}
`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "隔著鏡子的“Yo”與“tú”",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "Storni:一個不能哭的男人的眼淚",
    body: `
<p class="lede">Alfonsina Storni 生於瑞士,在阿根廷長大,於 <i>Irremediablemente…</i>(${W.storni.year} 年)中發表了“Peso ancestral”。它只有三個短詩節。</p>
${poem(M.PESO, "Alfonsina Storni,“Peso ancestral”,<i>Irremediablemente…</i>(布宜諾斯艾利斯,1919 年)")}
${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
<p>這首詩是一首 <i>apóstrofe</i>:說話者是一位女人,對“tú”,一個男人說話。他告訴她,他家族的男人從不哭(“Eran de acero”),而他說這話的同時,卻哭了。他的那一滴眼淚落進她的嘴裡,這是她喝過的最毒的毒藥,出自這麼小的一隻杯子。在最後的詩節,她明白了自己吞下的是什麼:“Dolor de siglos”,世世代代被禁止去感受的男人的痛苦,以及與他們一起承受的女人的痛苦。她的靈魂承載不了“Todo su peso”。</p>
<p>形式承載了意義。三行十一音節(<i>endecasílabos</i>:“${M.ENDECA.syl.join('-')}”),然後是一行五音節的短句(“${M.QUEBRADO.syl.join('-')}”),即 <i>pie quebrado</i>(斷足),每個詩節都以一記重擊作結:“Eran de acero.”“Así pequeño.”“Todo su peso.”偶數行共享 é-o 的半諧韻(abuelo, acero; veneno, pequeño; beberlo, peso)。反覆出現的“Tú me dijiste”是首語重複;眼淚是這首詩對一種繼承而來的男性氣概準則的<b>象徵</b>。</p>
<p>主題:<i>la construcción del género</i> 與 <i>el sistema patriarcal</i>,在此顯示它對兩性都造成傷害;<i>perspectiva</i>:男人的驕傲,是透過為它付出代價的女人來看的。標題說這份重量是祖傳的:一代代傳下來,不是自己選的。</p>
${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}
`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "鋼鐵的男人、一滴眼淚、世紀的重量",
  },
  {
    kicker: "2.C", title: "考試中:文本解釋", sub: "指出作者與時期;說明主題",
    body: `
<p class="lede">問答題第 1 題(約 ${M.EXAM.q1Min} 分鐘,占總分 ${M.EXAM.q1Pct}%,${M.EXAM.q1Pts} 分)給你一段指定作品的節錄,沒有標題或作者。用一段西班牙語文字,指出作者與時期,並說明某個指定的主題如何在節錄中、並在整部作品中展開。</p>
<p>像圖一樣取“Prendimiento”的第三段。<b>形式的線索</b>:八音節,偶數行的 ó-o 半諧韻,所以是 <i>romance</i>。<b>世界的線索</b>:gitanos、Guardia Civil、塞維亞。<b>風格的線索</b>:一把顫抖的刀、像小馬背脊的天空:民間形式中的前衛意象。合起來指向 Lorca 與 <i>Romancero gitano</i>,${W.lorca1.year} 年:前衛運動,<i>Generación del 27</i>。(2025 年的指引接受任何正確指出時期的說法,如“siglo XX”或運動名稱。)</p>
<p>然後是<b>主題</b>,例如 <i>las relaciones de poder</i>:在節錄中展示它(Antonio“sin vara de mimbre / entre los cinco tricornios”;嘲諷他不是真正的 Camborio),再把它連到整首詩(開頭的逮捕,結尾的監獄與衛兵的檸檬水)。</p>
<p>評分(2025):內容 1–3 分、語言 1–3 分。內容得 3 分,要用相關證據說明主題的發展並正確指出時期;2 分是指出作者或時期之一,並以一些證據討論主題;1 分只是提到主題。語言則依詞彙、文法與重音符號評斷。</p>
${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}
`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "線索,然後是時期與作者,再是主題",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "西班牙與美洲,從格拉納達到布宜諾斯艾利斯:本單元作品寫成的地方。", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `西班牙內戰(${M.WAR[0]}–${M.WAR[1]} 年):Lorca 在內戰最初幾週,即 ${M.LORCA_DIED} 年,於格拉納達附近被槍殺。`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `古巴革命於 ${M.REVOLUTION} 年奪取政權;Morejón 的“Mujer negra”就以它作結。`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "每一枚大頭針是一部作品,在出版或完成的那一年升起。", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `這個世紀,${M.ERA.from}–${M.ERA.to} 年:西班牙戰爭(紅色)與革命後的古巴(藍色)。`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "整部戲只有一個場景:Bernarda 家的一個房間,白牆、門,以及對著街道關上的鐵窗。", facts: () => [['acts', `${M.ACTS}`], ['unities', "一個地點、短短的時間、一個行動"]] },
  pepe: { text: "Pepe el Romano,為了錢與 Angustias 訂婚,夜裡追求 Adela:他從不上舞台。", facts: () => [['seen', 'never']] },
  bernarda: { text: `Bernarda,${M.BERNARDA_AGE} 歲:她用手杖統治,最怕的是村裡人會說什麼。`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "轉向 Adela" : 'watching')]] },
  daughters: { text: "Angustias、Magdalena、Amelia 與 Martirio,被關在屋內守喪。", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `Adela,${M.DAUGHTERS[4][1]} 歲:綠衣、窗戶、折斷的手杖;她不肯被關住。`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "在門口" : "與她的姊妹們")]] },
  stage: { text: "空曠的舞台:沒有任何東西假裝是真的。演員們告訴觀眾,他們要講一個故事。", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "其他表演者扮演其他所有人:老闆們、妻子、守夜人、敘事者。", facts: () => [["各自的角色", 'several']] },
  man: { text: "那個男人(演員 1):失業的他接下死去看門狗的工作,並變成了它。", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "四肢著地" : M.dogU(u).fall > 0.3 ? 'stooping' : "一個男人")]] },
  kennel: { text: "狗屋(la casilla),他必須睡在那裡:這份工作的屋子成了他的。", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "穿過橄欖園通往塞維亞的路、變成金色的河、他被抓走的榆樹。", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "Antonio Torres Heredia,“hijo y nieto de Camborios”:驕傲、優雅,不戰而被捕。", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `Guardia Civil:${M.GUARDS} 頂三角帽,國家在鄉間道路上的權力。`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "romance 的前 16 行排成長條;藍色:帶有半諧韻的偶數行。", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `${M.ASSONANCE} 的 rima asonante:每個偶數行,直到詩的最後一個字。`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "逐音節數兩行;紅色:最後的重音,在第 7 個。", facts: () => [["第 1 行", M.OCTO.syl.join('-')], ["第 2 行", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "城市成了商店與服務的目錄:一個由物品構成的世界,沒有一樣是他的。", facts: () => [["畫出的商店", `${M.SHOPS * 2}`]] },
  walker: { text: "說話者四處走動,厭倦了“de ser hombre”,每走一步都更渺小。", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "首語重複:同樣的開頭一再出現,所以詩一直重新開始。", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "Guillén 的兩位祖父,一位非洲人、一位西班牙人,在孫子身上相會。", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "說話者,唯一看見這兩個影子的人,並把它們聚在一起。", facts: () => [['voice', "孫子"]] },
  woman: { text: "Morejón 的“yo”:一個女人就是許多女人,攀上古巴的歷史。", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "鏡子:desdoblamiento,一個女人分成兩個。", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”:別人所見的 Julia de Burgos,繫於丈夫、家庭與社會。", facts: () => [["對她的語氣", 'scorn']] },
  self: { text: "“Yo”:詩人,真正的自我,她說出這首詩。", facts: () => [["屬於", "沒有人"]] },
  peso: { text: "詩排成長條;藍色:結束每個詩節的短短第四行(pie quebrado)。", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "父親、祖父、家族中的男人們:“Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”:那個誇口他的男人從不哭、卻在說話時哭了的男人。", facts: () => [["被稱為", 'apóstrofe']] },
  speaker: { text: "說話者:她喝下那滴眼淚,明白了“Dolor de siglos”。", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "承載它的重量" : "接受那滴眼淚")]] },
  tear: { text: "眼淚:一滴,是這首詩對繼承而來的痛苦的象徵。", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "第 1 題所給的那類節錄:這次逮捕,沒有標題或作者。", facts: () => [['lines', '14']] },
  clues: { text: "三條線索:romance 的形式、gitanos 與衛兵的世界、前衛的意象。", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `時期與作者:Lorca,Romancero gitano(${W.lorca1.year} 年),前衛運動。`, facts: () => [['scored', "內容 1–3"]] },
  theme: { text: "主題,在節錄與整部作品中的說明。", facts: () => [['e.g.', "las relaciones de poder"]] },
};
