// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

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
    kicker: "第 6 章", title: "Teatro y poesía del siglo XX", sub: "舞台、谣曲与分裂的自我",
    body: `
      <p class="lede">课程的第6单元收录了${W.storni.year}年到${W.morejon.year}年间写成的八部作品，从马德里和格拉纳达到哈瓦那、圣胡安和布宜诺斯艾利斯：两部戏剧和六首诗。它们来自一个充满先锋派、内战、独裁和革命的世纪。</p>
      <p>图中沿着一条线展开这个世纪，并把每部作品钉在写成的地方。在西班牙，1920年代的诗人（后来被称为<i>Generación del 27</i>）把谣曲这样的古老西班牙形式与先锋派（<i>las vanguardias</i>）惊人的意象结合起来。费德里科·加西亚·洛尔迦就是其中之一。西班牙内战（${M.WAR[0]}–${M.WAR[1]}）终结了那个世界：洛尔迦在${M.LORCA_DIED}年于格拉纳达附近被枪杀，就在他完成<i>La casa de Bernarda Alba</i>几周之后。在加勒比地区，尼古拉斯·纪廉以及后来的南希·莫雷洪，把古巴历史的非洲那一半写进了诗里；${M.REVOLUTION}年古巴革命掌权。女诗人（阿根廷的阿方西娜·斯托尼、波多黎各的胡莉娅·德·布尔戈斯）质疑社会为她们写好的角色。</p>
      <p>指定书单上的作品：洛尔迦的<i>La casa de Bernarda Alba</i>和“Prendimiento de Antoñito el Camborio en el camino de Sevilla”；奥斯瓦尔多·德拉贡的<i>El hombre que se convirtió en perro</i>；巴勃罗·聂鲁达的“Walking around”；纪廉的“Balada de los dos abuelos”；莫雷洪的“Mujer negra”；布尔戈斯的“A Julia de Burgos”；斯托尼的“Peso ancestral”。</p>
      <p>贯穿这些作品的主题是课程大纲的：<i>la construcción del género</i>（性别的建构）和<i>el sistema patriarcal</i>；<i>las sociedades en contacto</i>（相互接触的社会）；<i>las relaciones de poder</i>（权力）；<i>la dualidad del ser</i>（分裂的自我）。戏剧有它自己的术语：<i>acotaciones</i>（舞台说明）、<i>público</i>（观众）、<i>acto</i>（幕）、<i>tragedia</i>（悲剧）、<i>las tres unidades</i>（三一律）。</p>`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "地图和世纪上的八部作品",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "一座女人的房子、一位母亲的统治，和荣誉的代价",
    body: `
      <p class="lede">洛尔迦在${M.LORCA_DIED}年6月，也就是他被杀前两个月，完成了<i>La casa de Bernarda Alba</i>，这是一部${M.ACTS}幕悲剧，副标题是“drama de mujeres en los pueblos de España”。它于${M.PREMIERE}年在布宜诺斯艾利斯首次上演。（这部戏仍受版权保护，所以这里只作描述，不作引用。）</p>
      <p>情节很简单。第二任丈夫的葬礼之后，${M.BERNARDA_AGE}的贝尔纳达把自己和五个未婚的女儿关在家里，守丧（<i>luto</i>）${M.MOURNING_YEARS}年。大女儿安古斯蒂亚斯（${M.DAUGHTERS[0][1]}）继承了父亲的钱，所以村里的年轻人佩佩·埃尔·罗马诺要娶她。但他在夜里到最小的女儿阿德拉（${M.DAUGHTERS[4][1]}）的窗前求爱。同样爱着他的马蒂里奥在一旁看着。当阿德拉违抗母亲并折断她的手杖时，贝尔纳达向佩佩开枪；马蒂里奥说他死了；阿德拉上吊自杀。贝尔纳达下令把她的女儿穿成处女的样子下葬，并以要求沉默结束全剧。</p>
      <p>把它当作戏剧来读。<b>场景</b>从不变换：一座房子，白色的墙，装着栏杆的窗。洛尔迦紧扣<i>las tres unidades</i>（一个地点、短暂的时间跨度、一个行动），所以观众和这些女人一起被关在里面。男人从不出场：佩佩·埃尔·罗马诺只被人谈起，一个存在于墙外的人。舞台说明（<i>acotaciones</i>）和物件成了<b>象征</b>：贝尔纳达的手杖（<i>el bastón</i>）象征她的权威，阿德拉的绿裙子象征欲望与反抗，第三幕里踢着墙壁的种马象征这座房子容不下的激情。</p>
      <p>主题是课程大纲的<i>sistema patriarcal</i>和<i>construcción del género</i>：一位女性对自己的女儿执行男性荣誉准则的规则，最在意的是邻居会怎么说（<i>la imagen pública y la imagen privada</i>）。它的<i>falla trágica</i>（悲剧性缺陷）是贝尔纳达的骄傲；它的最后一个词是她的命令：“¡Silencio!”</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "白色的房子和门口的女儿",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "德拉贡为演员写的故事：让人变成狗的贫穷",
    body: `
      <p class="lede">阿根廷剧作家奥斯瓦尔多·德拉贡把<i>El hombre que se convirtió en perro</i>写成他的<i>Historias para ser contadas</i>（${W.dragun.year}）中的一篇，这是要“被讲述”的短剧。（受版权保护：这里作描述。）</p>
      <p>首先要看的是它的形式。有${M.ACTORS}位表演者，三位男演员和一位女演员；他们走上空旷的舞台，告诉观众他们要讲一个故事。他们之间分担所有的角色，并在我们面前变换身份：男人、他的妻子、老板、守夜人、叙述者。没有任何东西假装是真的。课程大纲在这里的术语是<i>personaje</i>、<i>ambiente</i>、<i>acotaciones</i>、<i>público</i>、<i>diálogo</i>、<i>ironía</i>、<i>sátira</i>和<i>hipérbole</i>。</p>
      <p>故事：一个男人找工作，什么也找不到，直到一家工厂给他一份看门狗的工作，因为狗死了。他接受了，因为家里需要钱，而这份工资仍不够生活。他睡在狗窝里，习惯了啃骨头，学会四肢着地走路和吠叫，渐渐地再也无法成为别的什么。最后他无法面对怀孕的妻子，吠叫着跑开。</p>
      <p>这部戏属于<b>荒诞派戏剧</b>（<i>teatro del absurdo</i>）：一件不可能的事，用平淡的日常逻辑讲出来。夸张（<i>hipérbole</i>）正是关键。真的变成一条狗，是德拉贡展示一份有辱人格的工作和对贫穷的恐惧对人做了什么的方式。老板们的客气是<i>ironía</i>；整体是对一个重工作而轻劳动者的社会的<i>sátira</i>。课程大纲把它与<i>las divisiones socioeconómicas</i>和<i>las relaciones de poder</i>这些主题配对，并把它与<i>Lazarillo de Tormes</i>比较，那是另一个关于饥饿和主人的故事。</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "一个男人、一个狗窝，和讲述这一切的演员",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "洛尔迦的吉卜赛谣曲：一个骄傲的男人在路上被捕",
    body: `
      <p class="lede"><i>Romancero gitano</i>（${W.lorca1.year}）用古老的<i>romance</i>（谣曲）形式重述安达卢西亚的罗姆人（<i>gitanos</i>），带着中世纪歌手不会想到的意象。这一首题献给女演员玛格丽塔·西尔古，讲述一次逮捕。</p>
      ${poem(M.ROMANCE, "费德里科·加西亚·洛尔卡，“Prendimiento de Antoñito el Camborio en el camino de Sevilla”，<i>Romancero gitano</i>（1928）")}
      <p>故事是<i>romance</i>式的：从中间开始（<i>in medias res</i>），在路上，有一个名字、一个家族（“hijo y nieto de Camborios”）和一根柳条手杖。安东尼奥优雅、闲散而骄傲：他把柠檬扔进河里，直到河水变成金色。然后，“bajo las ramas de un olmo”，乡村国民警卫队把他“codo con codo”，双臂绑起带走。当他再回到诗中时，他“sin vara de mimbre / entre los cinco tricornios”。</p>
      <p>第三部分是谁在说，诗里没有明说：是嘲笑他的警卫队，是他的族人的声音，还是诗人。无论如何，它指责安东尼奥不是真正的卡姆沃里奥，真正的卡姆沃里奥会反抗（“una fuente / de sangre con cinco chorros”）。“¡Se acabaron los gitanos / que iban por el monte solos!”哀悼一个更自由、更古老的世界；“tiritando bajo el polvo”的刀就是它失去的勇气。</p>
      <p>主题是课程大纲的<i>las relaciones de poder</i>和<i>las sociedades en contacto</i>：戴着三角帽的国家，对一个边缘民族。结尾用反讽说出来：警卫们“beben limonada todos”，而天空“reluce / como la grupa de un potro”，像安东尼奥所没有的那样自由。</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "去塞维利亚的路、榆树和五名警卫",
  },
  {
    kicker: "1.C", title: "romance与它的声音", sub: "八个音节，每个偶数行一个元音音响",
    body: `
      <p class="lede"><i>romance</i>是任意长度的八音节诗（<i>versos octosílabos</i>），偶数行用<i>rima asonante</i>（元音韵：从最后一个重读元音起元音相同），奇数行不押韵（<i>verso blanco</i>）。它是西班牙最古老的民间形式，是中世纪“Romance de la pérdida de Alhama”（第1单元）的形式。</p>
      <p><b>像图中那样数音节。</b>“${M.OCTO.syl.join('-')}”：${M.OCTO.syl.length}。最后一个重音落在第${M.OCTO.stress}个音节“-re-”上，所以这一行是<i>llano</i>，按写出来的数。“${M.OCTO2.syl.join('-')}”也是${M.OCTO2.syl.length}，因为“-jo y”连成一个音节：<i>sinalefa</i>（跨词界的两个元音听起来是一个）。</p>
      <p><b>听元音韵。</b>偶数行以Camborios、toros、garboso、ojos、redondos、oro、olmo、codo结尾：全是重读的ó再加o（${M.ASSONANCE}）。诗把这个音一直保持到最后一个词“potro”。奇数行（Heredia、mimbre、luna、bucles）完全不押韵。</p>
      <p>为什么这对分析重要：稳定的八音节节拍和反复出现的ó-o，让这首诗听起来像一首大声唱出的古老谣曲（<i>la tradición oral</i>），而它的意象却是新的：一个“moreno de verde luna”的男人，一个“colgada a un hombro”的黄昏。民间形式与先锋派隐喻的这种结合是洛尔迦的标志，也是任何要你说出时期的题目中的一条线索。</p>
      <p>这首诗的其他课程大纲术语：<i>voz poética</i>（说话人）、<i>símbolo</i>、<i>imagen</i>、<i>alusión</i>、<i>ambigüedad</i>（谁在嘲笑安东尼奥？）、<i>verosimilitud</i>。</p>`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "数八音节诗行；连接元音韵",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "聂鲁达：一个厌倦了做人的人",
    body: `
      <p class="lede">智利的巴勃罗·聂鲁达在海外任领事的那些年里写下“Walking around”（收在<i>Residencia en la tierra</i>，马德里，${W.neruda.year}年）。这首诗仍受版权保护；它著名的第一行是“Sucede que me canso de ser hombre.”</p>
      <p>说话人走过一座城市：走进裁缝店和电影院，经过理发店、医院、矫形器械店、门廊和窗户。他看到的没有一样美，也没有一样属于他：城市呈现为一份待售的物品清单，和没有人在里面的躯体与衣服。他渴望暴力和逃离，他走得越久，意象越令人不安。</p>
      <p>这些手法让人感受到疏离。<b>自由诗</b>（<i>verso libre</i>）：长长的、不押韵的诗行，像疲惫的步伐那样移动。<b>首语重复</b>（<i>anáfora</i>）：一行又一行以同一个“Sucede que…”开头，所以诗不断重新开始，却哪儿也到不了。<b>列举</b>（<i>enumeración</i>）没有连词（<i>asíndeton</i>）或连词过多（<i>polisíndeton</i>），把事物堆叠起来。身体支离破碎的<b>超现实意象</b>（<i>imágenes</i>），显示一个自我在现代城市里分崩离析。</p>
      <p>课程大纲的主题是<i>la dualidad del ser</i>和<i>la construcción de la realidad</i>：自我在自己的身体和自己的城市里像个陌生人。英文标题本身就是一条线索：说话人是外国人，漫无目的地游荡。</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "一个男人走在商店街上",
  },
  {
    kicker: "2.A", title: "纪廉与莫雷洪：古巴的非洲人", sub: "两位祖父，和一位穿越几个世纪的女人",
    body: `
      <p class="lede">两首古巴诗把加勒比地区的非洲根源放在它历史的中心。两首都受版权保护，所以这里作描述。</p>
      <p><b>尼古拉斯·纪廉，“Balada de los dos abuelos”（${W.guillen.year}）。</b>它以“Sombras que sólo yo veo”开篇：说话人身边有两位祖父，一位非洲人，一位西班牙人。每一位都用各自的意象（一位是鼓、丛林和奴隶船上的锁链；另一位是盔甲、黄金和贸易）和各自的痛苦来刻画。诗从他们征服和奴役的历史，走到说话人把他们聚在一起的时刻，他们拥抱并歌唱。古巴的<i>mestizaje</i>（混血，非洲与西班牙的混合遗产）成了一个活生生的人。手法：<i>estribillo</i>（叠句）、<i>aliteración</i>（头韵）和<i>elementos auditivos</i>（鼓声）、<i>gradación</i>（渐层）。</p>
      <p><b>南希·莫雷洪，“Mujer negra”（${W.morejon.year}）。</b>它的第一行“Todavía huelo la espuma del mar que me hicieron atravesar”，开启了由一个“yo”讲述的历史，这个“yo”代表数代黑人女性：被运过大西洋、被奴役、逃跑（<i>cimarrona</i>）到山中的自由聚居地、参加独立战争，最后随革命走下山脉。曾被人拥有的声音，最终成为自己土地和历史的主人。手法：<i>verso libre</i>、<i>gradación</i>，声音既是一个女人，又是许多女人。</p>
      <p>课程大纲把它们归在<i>las sociedades en contacto</i>和<i>el tiempo y el espacio</i>之下。比较时，看声音（一个让两位祖先联合的孙子；一个<i>就是</i>她祖先的女人）和时间（在历史之外的相遇；穿越历史的行进）。</p>`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "两位祖父相遇；一位女人攀上她的历史",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "诗人对她的另一个自我说话",
    body: `
      <p class="lede">波多黎各的胡莉娅·德·布尔戈斯在<i>Poema en veinte surcos</i>（${W.burgos.year}）中发表了“A Julia de Burgos”。它受版权保护；它的第一行是“Ya las gentes murmuran que yo soy tu enemiga”。</p>
      <p>这首诗是一个人的分裂，课程大纲称之为<i>desdoblamiento</i>（分身）。标题点出诗人的名字，说话人对“tú”说话：那个社会看到并认可的胡莉娅·德·布尔戈斯，一位体面的女士，一个属于丈夫的妻子，为别人而打扮，被人们会说什么所支配。说话人“yo”是她真正的自我，诗人：自由，不属于任何人，由感受和思想构成。</p>
      <p>结构是一个长长的<b>对照</b>（对立的<i>yuxtaposición</i>）：几乎每一行都把一个“tú eres…”放在一个“yo…”的对面。意象把一个冷漠的、卷了发化了妆的社会玩偶，与一个赤裸而燃烧的自我对立起来。最后，两者再也无法共存，说话人想象人群起义，自己随之前进，而“tú”被留在身后。</p>
      <p>主题：<i>la dualidad del ser</i>、<i>la construcción del género</i>和<i>el sistema patriarcal</i>。语气（<i>tono</i>）对“tú”是挑衅和轻蔑的。课程大纲把这首诗与胡安娜修女的“Hombres necios”（第3单元）、斯托尼的“Peso ancestral”和博尔赫斯的“Borges y yo”（第7单元）比较，那是另一个一分为二的自我。</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "“Yo”与“tú”，隔着镜子",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "斯托尼：一个不许哭的男人的眼泪",
    body: `
      <p class="lede">阿方西娜·斯托尼生于瑞士，在阿根廷长大，在<i>Irremediablemente…</i>（${W.storni.year}）中发表了“Peso ancestral”。它只有三个短诗节。</p>
      ${poem(M.PESO, "阿方西娜·斯托尼，“Peso ancestral”，<i>Irremediablemente…</i>（布宜诺斯艾利斯，1919）")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>这首诗是一个<i>apóstrofe</i>（呼语）：说话人是一位女性，对“tú”，一位男性说话。他告诉她，他家族的男人从不哭泣（“Eran de acero”），而他说着说着，哭了。他的一滴泪落进她的嘴里，那是她喝过的最毒的毒药，来自这样小的一只杯子。在最后一节，她明白了自己吞下的是什么：“Dolor de siglos”，历代被禁止去感受的男人的痛苦，以及与他们一同承受这痛苦的女人的痛苦。她的灵魂承受不起“Todo su peso”。</p>
      <p>形式承载着含义。三行十一音节诗行（<i>endecasílabos</i>：“${M.ENDECA.syl.join('-')}”），然后是一个五音节的短行（“${M.QUEBRADO.syl.join('-')}”），即<i>pie quebrado</i>（断足），让每一节都以一记重击收束：“Eran de acero.”“Así pequeño.”“Todo su peso.”偶数行共有é-o元音韵（abuelo, acero; veneno, pequeño; beberlo, peso）。反复出现的“Tú me dijiste”是首语重复；这滴泪是诗中被继承的男性气概准则的<b>象征</b>。</p>
      <p>主题：<i>la construcción del género</i>和<i>el sistema patriarcal</i>，在这里表现为对两种性别都造成伤害；<i>perspectiva</i>（视角）：男人的骄傲，是通过为它付出代价的女人看到的。标题说这重量是祖传的：一代代传下来，而不是自己选择的。</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "钢铁般的男人、一滴泪、几个世纪的重量",
  },
  {
    kicker: "2.C", title: "考试中：文本阐释", sub: "说出作者和时期；解释主题",
    body: `
      <p class="lede">自由回答第1题（约${M.EXAM.q1Min}分钟，占总分的${M.EXAM.q1Pct}%，${M.EXAM.q1Pts}分）给你一段指定作品的节选，没有标题和作者。请用西班牙语写一个段落，指出作者和时期，并解释某个指定的主题在这段节选中、乃至整部作品中如何发展。</p>
      <p>像图中那样看“Prendimiento”的第三部分。<b>形式的线索</b>：八音节诗行和偶数行的ó-o元音韵，所以是<i>romance</i>。<b>世界的线索</b>：gitanos、Guardia Civil、塞维利亚。<b>风格的线索</b>：一把颤抖的刀，一片像马驹脊背的天空：民间形式中的先锋派意象。它们合起来指向洛尔迦和<i>Romancero gitano</i>，${W.lorca1.year}年：先锋派，<i>Generación del 27</i>。（2025年的评分指南接受任何准确指出时期的说法，例如“siglo XX”或所属运动。）</p>
      <p>然后是<b>主题</b>，例如<i>las relaciones de poder</i>：在节选中表现它（安东尼奥“sin vara de mimbre / entre los cinco tricornios”；嘲讽他不是真正的卡姆沃里奥），再把它与整首诗联系起来（开头的逮捕，结尾的牢房和警卫们的柠檬水）。</p>
      <p>评分（2025年）：内容1–3分，语言1–3分。内容拿3分，要用相关证据解释主题的发展，并正确指出时期；2分是指出作者或时期之一，并用一些证据讨论主题；1分只是提到主题。语言按词汇、语法和重音符号评判。</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "线索，然后是时期和作者，然后是主题",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "西班牙和美洲，从格拉纳达到布宜诺斯艾利斯：本单元作品写成的地方。", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `西班牙内战（${M.WAR[0]}–${M.WAR[1]}）：洛尔迦在内战头几周，${M.LORCA_DIED}年，于格拉纳达附近被枪杀。`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `古巴革命于${M.REVOLUTION}年掌权；莫雷洪的“Mujer negra”以它作结。`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "每个图钉是一部作品，在出版或完成的年份升起。", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `这个世纪，${M.ERA.from}–${M.ERA.to}：西班牙战争（红色）和革命后的古巴（蓝色）。`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "整部戏只有一个布景：贝尔纳达家的一个房间，白色的墙，门，和对着街道关上的装栏杆的窗。", facts: () => [['acts', `${M.ACTS}`], ['unities', "一个地点，短暂的时间，一个行动"]] },
  pepe: { text: "佩佩·埃尔·罗马诺，因安古斯蒂亚斯的钱而与她订婚，夜里向阿德拉求爱：他从不在舞台上出现。", facts: () => [['seen', 'never']] },
  bernarda: { text: `贝尔纳达，${M.BERNARDA_AGE}：她用手杖统治，最怕的是村里人会怎么说。`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "转向阿德拉" : 'watching')]] },
  daughters: { text: "安古斯蒂亚斯、马格达莱娜、阿梅利娅和马蒂里奥，守丧期间被关在屋里。", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `阿德拉，${M.DAUGHTERS[4][1]}：绿裙子、窗户、折断的手杖；她不肯被关起来。`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "在门口" : "和她的姐姐们在一起")]] },
  stage: { text: "一个空旷的舞台：没有任何东西假装是真的。演员们告诉观众，他们要讲一个故事。", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "其他表演者扮演其他所有人：老板、妻子、守夜人、叙述者。", facts: () => [["各自的角色", 'several']] },
  man: { text: "那个男人（演员1）：失业后，他接下死去的看门狗的工作，并变成了它。", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "四肢着地" : M.dogU(u).fall > 0.3 ? 'stooping' : "一个男人")]] },
  kennel: { text: "他必须睡的狗窝（la casilla）：这份工作的房子成了他的家。", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "穿过橄榄树林去塞维利亚的路，变成金色的河，他被抓住的榆树。", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "安东尼奥·托雷斯·埃雷迪亚，“hijo y nieto de Camborios”：骄傲、优雅，不加反抗就被捕。", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `Guardia Civil：${M.GUARDS}顶三角帽，国家在乡间道路上的权力。`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "谣曲的前16行画成条形；蓝色：承载元音韵的偶数行。", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `${M.ASSONANCE}的rima asonante：每个偶数行，直到诗的最后一个词。`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "数两行，一个音节一个音节地数；红色：最后一个重音，在第7个。", facts: () => [["第1行", M.OCTO.syl.join('-')], ["第2行", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "城市成了商店和服务的目录：一个全是物的世界，没有一样属于他。", facts: () => [["画出的商店", `${M.SHOPS * 2}`]] },
  walker: { text: "说话人四处走着，厌倦了“de ser hombre”，每一步都变得更渺小。", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "首语重复：同样的开头一遍又一遍，所以诗不断重新开始。", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "纪廉的两位祖父，一位非洲人，一位西班牙人，在孙子身上相遇。", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "说话人，唯一看见这两个影子的人，把它们聚在一起。", facts: () => [['voice', "孙子"]] },
  woman: { text: "莫雷洪的“yo”：一个女人就是许多女人，攀登古巴的历史。", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "镜子：desdoblamiento，一个女人被一分为二。", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”：别人看到的胡莉娅·德·布尔戈斯，与丈夫、家庭和社会相连。", facts: () => [["对她的语气", 'scorn']] },
  self: { text: "“Yo”：诗人，真正的自我，说出这首诗的人。", facts: () => [["属于", "无人"]] },
  peso: { text: "诗画成条形；蓝色：每节结尾的第四行短行（pie quebrado）。", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "父亲、祖父、这一脉的男人：“Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”：那个夸口说自己家的男人从不哭、说着说着就哭了的男人。", facts: () => [["被称为", 'apóstrofe']] },
  speaker: { text: "说话人：她喝下这滴泪，明白了“Dolor de siglos”。", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "承受它的重量" : "接住这滴泪")]] },
  tear: { text: "这滴泪：一滴水，诗中象征祖传痛苦的符号。", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "一段第1题会给出的那种节选：逮捕，没有标题和作者。", facts: () => [['lines', '14']] },
  clues: { text: "三条线索：谣曲形式、gitanos和警卫的世界、先锋派的意象。", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `时期和作者：洛尔迦，Romancero gitano（${W.lorca1.year}），先锋派。`, facts: () => [['scored', "内容 1–3"]] },
  theme: { text: "主题，在节选和整部作品中得到解释。", facts: () => [['e.g.', "las relaciones de poder"]] },
};
