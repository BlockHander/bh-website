// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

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
    kicker: "6단원", title: "Teatro y poesía del siglo XX", sub: "무대, 발라드, 그리고 분열된 자아",
    body: `
      <p class="lede">이 과목의 6단원은 ${W.storni.year}년부터 ${W.morejon.year}년 사이에 쓰인 여덟 작품을 모읍니다. 마드리드와 그라나다에서 아바나, 산후안, 부에노스아이레스까지, 희곡 두 편과 시 여섯 편입니다. 전위주의, 내전, 독재, 혁명의 한 세기에서 나왔습니다.</p>
      <p>그림은 이 세기를 한 줄 위에 달리게 하고 각 작품이 쓰인 곳에 핀을 꽂습니다. 스페인에서는 1920년대의 시인들(훗날 <i>Generación del 27</i>이라 불림)이 발라드 같은 옛 스페인 형식을 전위주의(<i>las vanguardias</i>)의 놀라운 이미지와 결합했습니다. 페데리코 가르시아 로르카도 그중 하나였습니다. 스페인 내전(${M.WAR[0]}–${M.WAR[1]})은 그 세계를 끝냈습니다. 로르카는 <i>La casa de Bernarda Alba</i>를 끝낸 지 몇 주 뒤인 ${M.LORCA_DIED}년 그라나다 근처에서 총살당했습니다. 카리브해에서는 니콜라스 기옌과 훗날 낸시 모레혼이 쿠바 역사의 아프리카 절반을 시에 써 넣었고, ${M.REVOLUTION}년 쿠바 혁명이 권력을 잡았습니다. 여성 시인들(아르헨티나의 알폰시나 스토르니, 푸에르토리코의 훌리아 데 부르고스)은 사회가 자신들에게 써 준 역할에 의문을 제기했습니다.</p>
      <p>필수 목록의 작품: 로르카의 <i>La casa de Bernarda Alba</i>와 “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, 오스발도 드라군의 <i>El hombre que se convirtió en perro</i>, 파블로 네루다의 “Walking around”, 기옌의 “Balada de los dos abuelos”, 모레혼의 “Mujer negra”, 부르고스의 “A Julia de Burgos”, 스토르니의 “Peso ancestral”.</p>
      <p>이 작품들을 관통하는 주제는 CED의 것입니다. <i>la construcción del género</i>(젠더의 구성)와 <i>el sistema patriarcal</i>, <i>las sociedades en contacto</i>(접촉하는 사회), <i>las relaciones de poder</i>(권력), <i>la dualidad del ser</i>(분열된 자아). 희곡에는 고유한 용어가 있습니다. <i>acotaciones</i>(무대 지시문), <i>público</i>(관객), <i>acto</i>, <i>tragedia</i>, <i>las tres unidades</i>(삼일치).</p>
`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "지도와 세기 위의 여덟 작품",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "여자들의 집, 어머니의 지배와 명예의 대가",
    body: `
      <p class="lede">로르카는 “drama de mujeres en los pueblos de España”라는 부제가 붙은 ${M.ACTS}막 비극 <i>La casa de Bernarda Alba</i>를 살해되기 두 달 전인 ${M.LORCA_DIED}년 6월에 끝냈습니다. ${M.PREMIERE}년 부에노스아이레스에서 처음 상연되었습니다. (이 희곡은 아직 저작권이 있어 인용하지 않고 설명합니다.)</p>
      <p>줄거리는 단순합니다. 두 번째 남편의 장례 뒤, ${M.BERNARDA_AGE}세의 베르나르다는 자신과 결혼하지 않은 다섯 딸을 ${M.MOURNING_YEARS}년의 상(<i>luto</i>) 동안 집 안에 가둡니다. 맏딸 앙구스티아스(${M.DAUGHTERS[0][1]}세)가 아버지에게서 돈을 물려받았기에 마을 청년 페페 엘 로마노가 그녀와 결혼하기로 합니다. 그런데 그는 밤마다 막내 아델라(${M.DAUGHTERS[4][1]}세)의 창가에서 구애합니다. 그를 역시 사랑하는 마르티리오가 지켜봅니다. 아델라가 어머니에게 맞서 지팡이를 부러뜨리자 베르나르다는 페페에게 총을 쏘고, 마르티리오는 그가 죽었다고 말하며, 아델라는 목을 맵니다. 베르나르다는 딸에게 처녀의 옷을 입히라고 명하고, 침묵을 요구하며 극을 닫습니다.</p>
      <p>연극으로 읽으세요. <b>배경</b>은 바뀌지 않습니다. 한 채의 집, 하얀 벽, 창살 달린 창. 로르카는 <i>las tres unidades</i>(한 장소, 짧은 시간, 하나의 행동)를 가까이 따르므로 관객은 여자들과 함께 갇힙니다. 남자들은 등장하지 않습니다. 페페 엘 로마노는 말로만 나오며 벽 건너편의 존재입니다. 무대 지시문(<i>acotaciones</i>)과 사물은 <b>상징</b>이 됩니다. 권위를 뜻하는 베르나르다의 지팡이(<i>el bastón</i>), 욕망과 반항을 뜻하는 아델라의 초록 드레스, 3막에서 벽을 걷어차는 수말은 집이 담아 두지 못하는 열정입니다.</p>
      <p>주제는 CED의 <i>sistema patriarcal</i>과 <i>construcción del género</i>입니다. 한 여성이 남성적 명예 규범의 규칙을 자기 딸들에게 강요하고, 무엇보다 이웃이 뭐라 할지를 신경 씁니다(<i>la imagen pública y la imagen privada</i>). 비극적 결함(<i>falla trágica</i>)은 베르나르다의 오만이며, 마지막 말은 그녀의 명령입니다. “¡Silencio!”</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}
`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "하얀 집과 문간의 딸",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "드라군의 배우들을 위한 이야기: 사람을 개로 만드는 가난",
    body: `
      <p class="lede">아르헨티나 극작가 오스발도 드라군은 “들려주기 위한” 짧은 희곡인 <i>Historias para ser contadas</i>(${W.dragun.year}) 중 하나로 <i>El hombre que se convirtió en perro</i>를 썼습니다. (저작권이 있어 설명합니다.)</p>
      <p>먼저 볼 것은 형식입니다. 출연자는 남자 배우 셋과 여자 배우 하나, ${M.ACTORS}명으로, 빈 무대에 나와 관객에게 이야기를 들려주겠다고 말합니다. 그들은 우리 눈앞에서 역할을 바꾸며 모든 역을 나누어 맡습니다. 남자, 그의 아내, 사장들, 야간 경비원, 서술자들. 어느 것도 실제인 척하지 않습니다. 여기서 CED의 용어는 <i>personaje</i>, <i>ambiente</i>, <i>acotaciones</i>, <i>público</i>, <i>diálogo</i>, <i>ironía</i>, <i>sátira</i>, <i>hipérbole</i>입니다.</p>
      <p>이야기: 일자리를 찾는 남자는 구하지 못하다가, 한 공장이 죽어 버린 경비견 일자리를 제안합니다. 가족에게 돈이 필요하기에 그는 받아들이지만, 그래도 살기에는 너무 적게 줍니다. 그는 개집에서 자고, 뼈에 익숙해지고, 네발로 걷고 짖는 법을 배우며, 조금씩 다른 무엇도 될 수 없게 됩니다. 결국 임신한 아내를 마주할 수 없어 짖으며 달아납니다.</p>
      <p>이 희곡은 <b>부조리극</b>(<i>teatro del absurdo</i>)에 속합니다. 불가능한 사건을 평범하고 담담한 논리로 이야기합니다. 과장(<i>hipérbole</i>)이 핵심입니다. 말 그대로 개가 된다는 것은 굴욕적인 일자리와 가난에 대한 두려움이 사람에게 무엇을 하는지를 드라군이 보여 주는 방식입니다. 사장들의 공손함은 <i>ironía</i>이고, 전체는 노동자보다 일을 더 중시하는 사회에 대한 <i>sátira</i>입니다. CED는 이 작품을 <i>las divisiones socioeconómicas</i>와 <i>las relaciones de poder</i>라는 주제와 짝짓고, 굶주림과 주인들의 또 다른 이야기인 <i>Lazarillo de Tormes</i>와 비교합니다.</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}
`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "남자, 개집, 그리고 그것을 들려주는 배우들",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "로르카의 집시 발라드: 길에서 체포된 자존심 센 남자",
    body: `
      <p class="lede"><i>Romancero gitano</i>(${W.lorca1.year})는 안달루시아의 로마인(<i>gitanos</i>)을 옛 발라드 형식인 <i>romance</i>로 다시 이야기하며, 중세의 가수라면 만들지 못했을 이미지를 씁니다. 배우 마르가리타 시르구에게 바친 이 작품은 한 번의 체포를 이야기합니다.</p>
      ${poem(M.ROMANCE, "페데리코 가르시아 로르카, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>Romancero gitano</i>(1928)")}
      <p>이야기는 <i>romance</i>의 것입니다. 한가운데에서(<i>in medias res</i>) 길 위에서, 이름과 가문(“hijo y nieto de Camborios”)과 버드나무 지팡이와 함께 시작합니다. 안토니오는 우아하고 한가하며 자존심이 셉니다. 강물이 금빛이 될 때까지 레몬을 던집니다. 그러다 “bajo las ramas de un olmo”에서 시골 민병대가 그를 “codo con codo”, 팔을 묶은 채 잡아갑니다. 그가 다시 시에 나타날 때는 “sin vara de mimbre / entre los cinco tricornios”입니다.</p>
      <p>셋째 부분을 누가 말하는지는 열려 있습니다. 그를 조롱하는 민병대일 수도, 그의 민족의 목소리일 수도, 시인일 수도 있습니다. 어느 쪽이든 안토니오가 싸웠을 진정한 카모리오가 아니라고 비난합니다(“una fuente / de sangre con cinco chorros”). “¡Se acabaron los gitanos / que iban por el monte solos!”는 더 자유롭던 옛 세계를 애도하며, “tiritando bajo el polvo”인 칼들은 그 잃어버린 용기입니다.</p>
      <p>주제는 CED의 <i>las relaciones de poder</i>와 <i>las sociedades en contacto</i>입니다. 삼각모를 쓴 국가가 주변부의 민족에 맞섭니다. 결말은 아이러니로 이를 말합니다. 민병대는 “beben limonada todos”하고, 하늘은 “reluce / como la grupa de un potro”, 안토니오에게는 없는 자유로움으로 빛납니다.</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}
`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "세비야로 가는 길, 느릅나무, 그리고 다섯 명의 민병대",
  },
  {
    kicker: "1.C", title: "로만세와 그 소리", sub: "여덟 음절, 그리고 짝수 행마다 하나의 모음 소리",
    body: `
      <p class="lede"><i>romance</i>는 길이에 제한이 없는 8음절 시행(<i>versos octosílabos</i>)의 시로, 짝수 행에 <i>rima asonante</i>(모음운: 마지막 강세 모음부터 같은 모음)가 있고 홀수 행은 자유롭습니다(<i>verso blanco</i>). 스페인에서 가장 오래된 민중 형식이며, 중세의 “Romance de la pérdida de Alhama”(1단원)의 형식입니다.</p>
      <p>그림처럼 <b>음절을 세어 보세요</b>. “${M.OCTO.syl.join('-')}”: ${M.OCTO.syl.length}. 마지막 강세는 ${M.OCTO.stress}번째 음절 “-re-”에 오므로 이 행은 <i>llano</i>이며 적힌 대로 셉니다. “${M.OCTO2.syl.join('-')}”도 ${M.OCTO2.syl.length}인데, “-jo y”가 한 음절로 합쳐지기 때문입니다. 이것이 <i>sinalefa</i>(단어 경계의 두 모음이 하나로 소리 나는 것)입니다.</p>
      <p><b>모음운을 들어 보세요.</b> 짝수 행은 Camborios, toros, garboso, ojos, redondos, oro, olmo, codo로 끝납니다. 모두 강세가 있는 ó 다음에 o(${M.ASSONANCE})입니다. 시는 마지막 낱말 “potro”까지 이 소리를 유지합니다. 홀수 행(Heredia, mimbre, luna, bucles)은 전혀 운이 맞지 않습니다.</p>
      <p>분석에서 중요한 이유: 고른 여덟 음절의 박자와 되풀이되는 ó-o는 시에 소리 내어 부르는 옛 발라드(<i>la tradición oral</i>)의 소리를 주지만, 이미지는 새롭습니다. “moreno de verde luna”인 남자, “colgada a un hombro”인 저녁. 민중 형식과 전위적 은유의 이 혼합이 로르카의 특징이며, 시대를 밝히라는 문제에서 단서가 됩니다.</p>
      <p>이 시의 다른 CED 용어: <i>voz poética</i>(화자), <i>símbolo</i>, <i>imagen</i>, <i>alusión</i>, <i>ambigüedad</i>(누가 안토니오를 조롱하는가?), <i>verosimilitud</i>.</p>
`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "8음절 시행 세기, 모음운 잇기",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "네루다: 인간이라는 데 지친 남자",
    body: `
      <p class="lede">칠레 출신 파블로 네루다는 해외 영사로 지내던 시절에 “Walking around”(<i>Residencia en la tierra</i> 수록, 마드리드, ${W.neruda.year})를 썼습니다. 이 시는 저작권이 있으며, 유명한 첫 행은 “Sucede que me canso de ser hombre.”입니다.</p>
      <p>화자는 도시를 걷습니다. 양복점과 영화관, 이발소, 병원, 정형외과 용품점, 출입구와 창문을 지나갑니다. 그가 보는 것은 아름답지 않고 어느 것도 그의 것이 아닙니다. 도시는 파는 물건의 목록, 사람이 들어 있지 않은 몸과 옷으로 나타납니다. 그는 폭력과 탈출을 바라고, 걸을수록 이미지는 더 불편해집니다.</p>
      <p>장치들은 소외를 느끼게 합니다. <b>자유시</b>(<i>verso libre</i>): 지친 걸음처럼 움직이는 운 없는 긴 행. <b>수미상관 반복</b>(<i>anáfora</i>): 행마다 같은 “Sucede que…”로 시작해 시가 계속 처음으로 돌아가며 어디에도 이르지 못합니다. 접속사 없는(<i>asíndeton</i>) 또는 접속사가 지나치게 많은(<i>polisíndeton</i>) <b>열거</b>(<i>enumeración</i>)가 사물을 쌓아 올립니다. 조각난 몸의 <b>초현실적 이미지</b>(<i>imágenes</i>)는 현대 도시에서 무너져 가는 자아를 보여 줍니다.</p>
      <p>CED의 주제는 <i>la dualidad del ser</i>와 <i>la construcción de la realidad</i>입니다. 자신의 몸과 도시에서 이방인이 된 자아. 영어 제목 자체가 단서입니다. 화자는 외국인으로, 목적 없이 배회합니다.</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}
`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "가게가 늘어선 거리를 걷는 남자",
  },
  {
    kicker: "2.A", title: "기옌과 모레혼: 쿠바의 아프리카인", sub: "두 할아버지, 그리고 여러 세기를 건너는 여인",
    body: `
      <p class="lede">두 편의 쿠바 시는 카리브해 역사의 중심에 아프리카의 뿌리를 놓습니다. 둘 다 저작권이 있어 여기서는 설명합니다.</p>
      <p><b>니콜라스 기옌, “Balada de los dos abuelos”(${W.guillen.year}).</b> “Sombras que sólo yo veo”로 시작합니다. 화자는 아프리카인과 스페인인, 두 할아버지를 동반합니다. 각자 자신의 이미지(한쪽은 북, 정글, 노예선의 쇠사슬, 다른 쪽은 갑옷, 금, 교역)와 자신의 고통으로 그려집니다. 시는 정복과 노예제의 역사에서 화자가 둘을 만나게 하는 순간으로 나아가고, 둘은 포옹하며 노래합니다. 쿠바의 <i>mestizaje</i>(아프리카와 스페인의 혼합된 유산)가 살아 있는 한 사람이 됩니다. 장치: <i>estribillo</i>(후렴), <i>aliteración</i>, <i>elementos auditivos</i>(북소리), <i>gradación</i>.</p>
      <p><b>낸시 모레혼, “Mujer negra”(${W.morejon.year}).</b> 첫 행 “Todavía huelo la espuma del mar que me hicieron atravesar”는 흑인 여성 세대들을 대변하는 하나의 “yo”가 들려주는 역사를 엽니다. 대서양을 건너 실려 오고, 노예가 되고, 산속의 자유 정착지로 달아나고(<i>cimarrona</i>), 독립 전쟁에서 싸우고, 마침내 혁명과 함께 시에라에서 내려옵니다. 소유되었던 목소리는 자신의 땅과 역사의 주인으로 끝납니다. 장치: <i>verso libre</i>, <i>gradación</i>, 한 여성이자 여러 여성인 목소리.</p>
      <p>CED는 이 둘을 <i>las sociedades en contacto</i>와 <i>el tiempo y el espacio</i> 아래 묶습니다. 비교할 때는 목소리(두 조상을 하나로 잇는 손자, 조상들<i>이다</i>인 여성)와 시간(역사 밖의 만남, 역사를 가로지르는 행진)을 보세요.</p>
`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "두 할아버지가 만나고, 한 여인이 자신의 역사를 오른다",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "시인이 또 다른 자신에게 말한다",
    body: `
      <p class="lede">푸에르토리코의 훌리아 데 부르고스는 “A Julia de Burgos”를 <i>Poema en veinte surcos</i>(${W.burgos.year})에 발표했습니다. 저작권이 있으며, 첫 행은 “Ya las gentes murmuran que yo soy tu enemiga”입니다.</p>
      <p>이 시는 한 사람 안의 분열이며, CED는 이를 <i>desdoblamiento</i>(이중화)라고 부릅니다. 제목은 시인을 가리키고, 화자는 “tú”에게 말합니다. 사회가 보고 인정하는 훌리아 데 부르고스, 남편에게 속한 단정한 숙녀, 남을 위해 차려입고 화장하며 남의 말에 지배받는 사람입니다. 화자 “yo”는 참된 자아, 시인입니다. 자유롭고, 누구에게도 속하지 않으며, 감정과 생각으로 이루어졌습니다.</p>
      <p>구조는 긴 <b>대조</b>(반대되는 것의 <i>yuxtaposición</i>)입니다. 거의 모든 행이 “tú eres…”와 “yo…”를 맞세웁니다. 이미지는 머리를 말고 화장한 차가운 사회적 인형과 벌거벗고 불타는 자아를 대비합니다. 끝에서 둘은 더 이상 함께 살 수 없고, 화자는 군중이 일어서고 자신이 그와 함께 행진하며 “tú”는 뒤에 남겨지는 모습을 상상합니다.</p>
      <p>주제: <i>la dualidad del ser</i>, <i>la construcción del género</i>, <i>el sistema patriarcal</i>. 어조(<i>tono</i>)는 “tú”에게 도전적이고 경멸적입니다. CED는 이 시를 소르 후아나의 “Hombres necios”(3단원), 스토르니의 “Peso ancestral”, 보르헤스의 “Borges y yo”(7단원)와 비교합니다. 둘로 갈라진 또 다른 자아입니다.</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}
`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "거울 건너의 “Yo”와 “tú”",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "스토르니: 울어서는 안 되는 남자의 눈물",
    body: `
      <p class="lede">스위스에서 태어나 아르헨티나에서 자란 알폰시나 스토르니는 “Peso ancestral”을 <i>Irremediablemente…</i>(${W.storni.year})에 발표했습니다. 세 개의 짧은 연으로 이루어져 있습니다.</p>
      ${poem(M.PESO, "알폰시나 스토르니, “Peso ancestral”, <i>Irremediablemente…</i>(부에노스아이레스, 1919)")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>시는 <i>apóstrofe</i>입니다. 여성인 화자가 남성인 “tú”에게 말합니다. 그는 자기 집안의 남자들은 울지 않았다고(“Eran de acero”) 말하고, 그렇게 말하면서 웁니다. 그의 눈물 한 방울이 그녀의 입에 떨어지는데, 그것은 그토록 작은 잔에서 그녀가 마셔 본 가장 지독한 독입니다. 마지막 연에서 그녀는 자신이 삼킨 것이 무엇인지 깨닫습니다. “Dolor de siglos”, 느끼는 것을 금지당한 모든 세대 남자들의 고통과, 그들과 함께 그것을 감당한 여자들의 고통입니다. 그녀의 영혼은 “Todo su peso”를 질 수 없습니다.</p>
      <p>형식이 의미를 실어 나릅니다. 열한 음절 세 행(<i>endecasílabos</i>: “${M.ENDECA.syl.join('-')}”) 다음에 다섯 음절의 짧은 행(“${M.QUEBRADO.syl.join('-')}”), 곧 각 연을 한 방으로 끝내는 <i>pie quebrado</i>(부러진 발)가 옵니다. “Eran de acero.” “Así pequeño.” “Todo su peso.” 짝수 행은 é-o 모음운을 공유합니다(abuelo, acero; veneno, pequeño; beberlo, peso). 되풀이되는 “Tú me dijiste”는 수미상관 반복이며, 눈물은 물려받은 남성성 규범을 나타내는 시의 <b>상징</b>입니다.</p>
      <p>주제: <i>la construcción del género</i>와 <i>el sistema patriarcal</i>, 여기서는 두 성 모두를 아프게 하는 모습으로 나타납니다. <i>perspectiva</i>: 남자의 자존심은 그 대가를 치르는 여자를 통해 보입니다. 제목은 그 무게가 조상에게서 왔다고 말합니다. 선택한 것이 아니라 대대로 내려온 것입니다.</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}
`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "강철 같은 남자들, 눈물 한 방울, 여러 세기의 무게",
  },
  {
    kicker: "2.C", title: "시험에서: 텍스트 설명", sub: "저자와 시대를 밝히고, 주제를 설명하라",
    body: `
      <p class="lede">서술형 1번(약 ${M.EXAM.q1Min}분, 점수의 ${M.EXAM.q1Pct}%, ${M.EXAM.q1Pts}점)은 제목과 저자가 없는 필수 작품의 발췌문을 줍니다. 스페인어로 한 단락에서 저자와 시대를 밝히고, 주어진 주제가 발췌문과 작품 전체에서 어떻게 전개되는지 설명합니다.</p>
      <p>그림처럼 “Prendimiento”의 셋째 부분을 살펴봅시다. <b>형식의 단서</b>: 8음절과 짝수 행의 ó-o 모음운이므로 <i>romance</i>입니다. <b>세계의 단서</b>: gitanos, Guardia Civil, 세비야. <b>문체의 단서</b>: 떨리는 칼, 망아지 등 같은 하늘. 민중 형식 속의 전위적 이미지입니다. 이를 합치면 로르카와 ${W.lorca1.year}년의 <i>Romancero gitano</i>, 곧 전위주의와 <i>Generación del 27</i>을 가리킵니다. (2025년 채점 지침은 “siglo XX”나 사조처럼 시대를 정확히 밝히기만 하면 인정합니다.)</p>
      <p>그다음 <b>주제</b>를, 예를 들어 <i>las relaciones de poder</i>로 잡아 발췌문에서 보여 주고(안토니오 “sin vara de mimbre / entre los cinco tricornios”, 그가 진정한 카모리오가 아니라는 조롱), 시 전체와 연결합니다(처음의 체포, 끝의 감옥과 민병대의 레모네이드).</p>
      <p>채점(2025): 내용 1–3점, 언어 1–3점. 내용 3점은 관련 근거로 주제의 전개를 설명하고 시대를 정확히 밝힌 경우, 2점은 저자나 시대 중 하나를 밝히고 어느 정도의 근거로 주제를 논한 경우, 1점은 주제를 언급만 한 경우입니다. 언어는 어휘, 문법, 악센트로 판단합니다.</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}
`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "단서, 그다음 시대와 저자, 그다음 주제",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "그라나다에서 부에노스아이레스까지, 스페인과 아메리카: 이 단원의 작품이 쓰인 곳.", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `스페인 내전(${M.WAR[0]}–${M.WAR[1]}): 로르카는 그 첫 몇 주 안인 ${M.LORCA_DIED}년에 그라나다 근처에서 총살당했습니다.`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `쿠바 혁명은 ${M.REVOLUTION}년에 권력을 잡았고, 모레혼의 “Mujer negra”는 그것으로 끝납니다.`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "핀 하나가 작품 하나, 출간되거나 완성된 해에 솟아오릅니다.", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `${M.ERA.from}–${M.ERA.to}년의 세기: 스페인 전쟁(빨간색)과 혁명 이후의 쿠바(파란색).`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "희곡 전체를 위한 하나의 무대: 베르나르다 집의 방, 하얀 벽, 거리를 향해 닫힌 문과 창살 달린 창.", facts: () => [['acts', `${M.ACTS}`], ['unities', "한 장소, 짧은 시간, 하나의 행동"]] },
  pepe: { text: "페페 엘 로마노, 돈 때문에 앙구스티아스와 약혼하고 밤마다 아델라에게 구애합니다. 그는 무대에 나오지 않습니다.", facts: () => [['seen', 'never']] },
  bernarda: { text: `${M.BERNARDA_AGE}세의 베르나르다: 지팡이로 다스리며, 무엇보다 마을이 뭐라 할지를 두려워합니다.`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "아델라에게 돌아서다" : 'watching')]] },
  daughters: { text: "앙구스티아스, 마그달레나, 아멜리아, 마르티리오는 상복을 입고 집 안에 갇혀 있습니다.", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `${M.DAUGHTERS[4][1]}세의 아델라: 초록 드레스, 창문, 부러진 지팡이. 그녀는 갇혀 지내지 않을 것입니다.`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "문간에서" : "언니들과 함께")]] },
  stage: { text: "빈 무대: 어느 것도 실제인 척하지 않습니다. 배우들은 관객에게 이야기를 들려주겠다고 말합니다.", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "다른 출연자들이 나머지 모두를 연기합니다. 사장들, 아내, 경비원, 서술자들.", facts: () => [["각자의 역할", 'several']] },
  man: { text: "남자(배우 1): 실직한 그는 죽은 경비견의 일자리를 받아들이고, 그것이 됩니다.", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "네발로" : M.dogU(u).fall > 0.3 ? 'stooping' : "남자")]] },
  kennel: { text: "그가 잠자야 하는 개집(la casilla): 일자리의 집이 그의 집이 됩니다.", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "올리브 숲을 지나 세비야로 가는 길, 금빛이 된 강, 그가 잡히는 느릅나무.", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "안토니오 토레스 에레디아, “hijo y nieto de Camborios”: 자존심 세고 우아하며 싸움 없이 체포됩니다.", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `Guardia Civil: 삼각모 ${M.GUARDS}개, 시골길 위의 국가 권력.`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "막대로 나타낸 로만세의 첫 16행. 파란색: 모음운을 지닌 짝수 행.", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `${M.ASSONANCE}의 rima asonante: 모든 짝수 행에서 시의 마지막 낱말까지.`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "음절별로 센 두 행. 빨간색: 마지막 강세, 7번째.", facts: () => [["1행", M.OCTO.syl.join('-')], ["2행", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "가게와 서비스의 목록으로서의 도시: 사물들의 세계이며 어느 것도 그의 것이 아닙니다.", facts: () => [["그려진 가게들", `${M.SHOPS * 2}`]] },
  walker: { text: "걷고 있는 화자, “de ser hombre”에 지쳐, 걸음마다 더 작아집니다.", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "수미상관 반복: 같은 시작이 되풀이되어 시가 계속 처음으로 돌아갑니다.", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "기옌의 두 할아버지, 아프리카인과 스페인인이 손자 안에서 만납니다.", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "두 그림자를 홀로 보고 둘을 만나게 하는 화자.", facts: () => [['voice', "손자"]] },
  woman: { text: "모레혼의 “yo”: 여럿인 한 여인이 쿠바의 역사를 오릅니다.", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "거울: desdoblamiento, 둘로 갈라진 한 여인.", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”: 다른 사람들이 보는 훌리아 데 부르고스, 남편, 가족, 사회에 매인 존재.", facts: () => [["그녀를 향한 어조", 'scorn']] },
  self: { text: "“Yo”: 시를 말하는 시인, 참된 자아.", facts: () => [["에 속한다", "아무도 없음"]] },
  peso: { text: "막대로 나타낸 시. 파란색: 각 연을 끝내는 짧은 넷째 행(pie quebrado).", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "아버지, 할아버지, 혈통의 남자들: “Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”: 자기 집안 남자들은 울지 않는다고 자랑하다가 그렇게 말하며 우는 남자.", facts: () => [["라고 불린다", 'apóstrofe']] },
  speaker: { text: "화자: 눈물을 마시고 “Dolor de siglos”를 이해합니다.", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "그 무게를 지다" : "눈물을 받다")]] },
  tear: { text: "눈물: 한 방울, 물려받은 고통을 나타내는 시의 상징.", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "1번 문제가 내는 유형의 발췌문: 제목도 저자도 없는 체포 장면.", facts: () => [['lines', '14']] },
  clues: { text: "세 가지 단서: 로만세 형식, 집시와 민병대의 세계, 전위적 이미지.", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `시대와 저자: 로르카, Romancero gitano(${W.lorca1.year}), 전위주의.`, facts: () => [['scored', "내용 1–3점"]] },
  theme: { text: "발췌문과 작품 전체에서 설명한 주제.", facts: () => [['e.g.', "las relaciones de poder"]] },
};
