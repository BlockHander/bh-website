// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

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
    kicker: "7장", title: "El Boom latinoamericano", sub: "미로, 마법, 그리고 이야기의 일부가 된 독자",
    body: `
      <p class="lede">1960년대에 라틴아메리카에서 쓰인 소설이 갑자기 전 세계에서 읽히기 시작했다. 훌리오 코르타사르의 <i>Rayuela</i>(${M.BOOM.rayuela}), 카를로스 푸엔테스의 <i>La muerte de Artemio Cruz</i>(${M.BOOM.artemio}), 가브리엘 가르시아 마르케스의 <i>Cien años de soledad</i>(${M.BOOM.cien})은 번역되고, 논쟁을 불러일으키고, 엄청나게 팔렸다. 비평가들은 이 현상을 <i>Boom</i>이라 불렀다.</p>
      <p>이 단원에서는 단편 여덟 편을 읽는다. 일부는 붐보다 앞선다. 보르헤스와 룰포는 1950년대에 썼고, 붐 작가들은 이들에게서 배웠다. 이사벨 아옌데의 이야기는 붐 이후인 ${W.palabras.year}년 작품이다. 그림은 각 작가의 나라를 지도 위에, 각 이야기를 연표 위에 놓고, 붐의 십 년을 파란색으로 표시한다.</p>
      <p>단원 전체에 세 가지 생각이 흐른다. <b><i>Lo real maravilloso</i></b>(경이로운 현실)는 알레호 카르펜티에르가 ${M.BOOM.carpentier}년에 쓴 표현으로, 라틴아메리카의 역사와 자연은 이미 그 자체로 놀랍다는 뜻이다. <b><i>Realismo mágico</i></b>(마술적 사실주의)는 서술 방식이다. 불가능한 일을 일상적인 일과 똑같이 차분한 목소리로 말하고, 이야기 속 누구도 놀라지 않는다. 그리고 <b>능동적인 독자</b>다. 이 이야기들은 시간의 순서를 깨뜨리고, 현실의 층위를 섞고, 결말을 열어 두기 때문에 독자가 이야기를 직접 세워야 한다.</p>
      <p>여기 나오는 이야기는 모두 아직 저작권이 있으므로, 이 장에서는 자기 말로 이야기를 전하고 각 작품에서 많아야 한 줄만 인용한다. 시험에서는 발췌문으로 만나게 된다. 여러분이 가져가야 할 것은 이 장이 가르치는 내용, 즉 각 이야기의 구조, 서술자, 핵심 장치, 그리고 배경이다.</p>
      <p>붐에 대한 짧은 인터뷰를 들어 보자(Atlas를 위해 쓴 글이며, 비평가는 가상의 인물이다). 시험에서 인터뷰는 한 번만 재생된다.</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "작가들의 나라, 작품들의 연도",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "호르헤 루이스 보르헤스, El hacedor(1960): 공적인 자아와 사적인 자아",
    body: `
      <p class="lede">산문 한 쪽에서 “yo”라는 서술자가 또 다른 남자 “Borges”를 묘사한다. 이름이 인명사전에 실린 유명한 작가다. 서술자는 부에노스아이레스를 걷고 살아가며, Borges는 명성과 찬사를 얻는다.</p>
      <p>둘은 모든 것을 공유한다. 서술자는 모래시계, 지도, 18세기 활자체, 어원, 커피 맛, 스티븐슨의 산문을 좋아한다. Borges도 그것들을 좋아하지만 허영심에서이며, 배우의 소품으로 바꿔 버린다. 세월이 흐르면서 서술자는 Borges에게 점점 더 많은 자신을 내주는데, 시간과 무한을 가지고 노는 문학적 유희까지 내준다. 그림에서는 취향들이 파란 “yo”에게서 받침대 위의 붉은 “Borges”에게로 하나씩 넘어간다.</p>
      <p>핵심 장치는 <i>desdoblamiento</i>(자아가 둘로 갈라짐)다. 이것은 <i>la dualidad del ser</i>라는 오래된 주제를 수수께끼로 바꾼다. 서술자는 공적 인물에게 자신을 잃고 있다고 말하는데, 정작 우리가 읽는 이 글 자체가 “Borges”라고 서명된 문학 작품이다. 마지막 줄은 독자가 그 역설과 마주하게 한다.</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>서술자는 1인칭(<i>narrador en primera persona</i>)이지만, 문제는 바로 그 1인칭이다. 어느 쪽 사람인가? 그래서 CED는 이 작품에 <i>ambigüedad</i>, <i>perspectiva</i>, <i>paradoja</i>를, 그리고 주제로 <i>la creación literaria</i>를 꼽는다. 곧 자기 글이 만들어 내는 인물로서의 작가다.</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · 주제: la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "Yo와 Borges, 그리고 둘 사이의 한 페이지",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "보르헤스, Ficciones(1956): 두 혈통, 여정, 모호한 결말",
    body: `
      <p class="lede">후안 달만은 ${M.SUR.year}년 부에노스아이레스의 사서다. 한 할아버지 요하네스 달만은 ${M.SUR.arrived}년에 도착한 독일인 목사였고, 다른 할아버지 프란시스코 플로레스는 국경에서 창에 찔려 죽은 군인이었다. 달만은 두 번째 혈통, 곧 <i>criollo</i> 쪽을 택하고, 목장이 있는 남쪽을 꿈꾼다.</p>
      <p>줄거리는 그림 속 걸음을 따라 흐른다. 새로 산 <i>천일야화</i>를 들고 계단을 서둘러 오르다가 머리를 다치고, 열병, 패혈증, 요양원, 수술을 겪는다. 회복한 그는 남쪽으로 가는 기차를 탄다. 시골 가게(<i>almacén</i>)에서 젊은 일꾼들이 그를 조롱하고, 늙은 가우초가 단검을 던져 준다. 싸울 줄 모르는 달만은 그것을 집어 들고 평원으로 나간다. 마지막 말은 그가 “sale a la llanura”라는 것이다.</p>
      <p>배경은 아르헨티나의 오랜 대립인 <i>civilización</i>과 <i>barbarie</i>인데, 이는 사르미엔토가 <i>Facundo</i>(1845)에서 쓴 용어로, 책으로 가득한 유럽식 도시 대 가우초의 평원을 뜻한다. 달만은 두 가지를 모두 피에 지니고 있다. 그가 향하는 남쪽은 과거로, 그리고 자신이 읽은 문학 속으로 들어가는 여행이기도 하다.</p>
      <p>결말은 <b>모호하다</b>. 보르헤스 자신도 이 이야기를 사건의 직접적인 서술로 읽을 수도, 다른 방식으로 읽을 수도 있다고 암시했다. 두 번째 읽기는 이렇다. 달만은 요양원을 떠난 적이 없고, 결투는 그가 택했을 법한 죽음을 수술대 위에서 꿈꾼 것이다. 가게 주인이 요양원 직원을 닮은 것처럼 여러 세부가 되풀이되는 점이 꿈이라는 해석을 뒷받침한다. 그림에서는 매 반복이 끝날 때마다 파란 돔이 여정의 후반부 위로 내려앉는데, 이것이 꿈으로 읽는 해석이다.</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · 주제: las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "도서관에서 평원까지",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "후안 룰포, El Llano en llamas(1953): 아버지, 아들, 희망",
    body: `
      <p class="lede">밤에 한 노인이 다 큰 아들 이그나시오를 어깨에 메고 토나야 마을을 향해 길을 걷는다. 이그나시오는 심하게 다쳤다. 아버지는 길이 보이지 않아, 자기보다 머리가 높이 있는 아들에게 마을이 가깝다는 신호인 개 짖는 소리가 들리느냐고 계속 묻는다.</p>
      <p>이야기 대부분은 간결하고 건조한 서술자가 감싸는 <b>대화</b>(<i>diálogo</i>)다. 대화를 통해 이그나시오가 누구인지 알게 된다. 대부 등 여러 사람을 죽인 도둑이자 살인자다. 아버지는 아들에 대한 사랑이 아니라 아들의 죽은 어머니 때문에 그를 업고 간다고 말한다. 업고 가는 내내 이그나시오를 저주한다. <i>tono</i>(어조)는 거칠면서 동시에 애도에 잠겨 있다.</p>
      <p>개들은 이 이야기의 가장 큰 장치다. 개 짖는 소리는 마을, 도움, 희망을 뜻하며, 이그나시오가 아직 대답할 수 있는 동안에는 한 번도 들리지 않는다. 마지막에 토나야에 이르러 아버지가 아들을 내려놓자, 사방에서 개 짖는 소리가 들린다. 아버지의 책망이 이 이야기의 마지막 줄이다.</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>이그나시오는 아마 가는 도중에 죽었을 것이다. 이야기는 그렇게 말하지 않으며, 독자는 그의 침묵과 축 늘어진 손에서 짐작한다. 이것이 <i>ambiente</i>와 <i>atmósfera</i>를 통한 <i>prefiguración</i>(복선)이다. 달, 둘이 함께 만드는 하나의 그림자, 침묵. 배경은 혁명 이후의 할리스코 시골로, 폭력과 가난의 땅이며 말도 간결하다.</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · 주제: las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "토나야로 가는 길",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "카를로스 푸엔테스, Los días enmascarados(1954): 새 도시의 옛 신",
    body: `
      <p class="lede">멕시코시티의 공무원 필리베르토가 아카풀코에서 휴가를 보내다 익사한다. 친구가 시신을 데려오러 가는 길에 필리베르토의 일기를 읽는다. 이 일기가 이야기 속의 이야기다.</p>
      <p>필리베르토는 콜럼버스 이전 시대의 미술품을 모았다. 라라구니야 시장에서 비의 신과 연결되는, 비스듬히 누운 돌 조각상 <i>Chac Mool</i>의 복제품을 사서 지하실에 두었다. 배관이 새고 지하실이 물에 잠기면서 조각상이 변한다. 이끼가 끼고, 말랑해지고, 마침내 살갗이 된다. 조각상은 살아나 집을 차지하고 주인을 하인으로 만든다. 필리베르토는 아카풀코, 바다로 달아났다가 익사한다. 그림은 그 변화를 보여 준다. 물(파랑)이 차오르고, 돌(회색)이 살(빨강)로 바뀐다.</p>
      <p>틀(일기를 읽는 친구)을 통해 푸엔테스는 두 가지 읽기를 열어 둔다. 필리베르토가 미쳤다는 것, 또는 그 신이 실재한다는 것. 마지막 장면은 아무것도 해결하지 않으면서 모든 것을 해결한다. 친구가 관을 들고 집에 도착하자, 가운 차림에 싸구려 로션과 화장을 한 “un indio amarillo”가 문을 열고, 시신을 지하실로 내려가라고 말한다.</p>
      <p>주제는 <i>el tiempo lineal y el tiempo circular</i>다. 근대적이고 관료적인 멕시코는 아스테카의 과거가 죽었고 수집할 수 있는 것이라고 여기지만, 과거는 물과 복종을 요구하며 돌아온다. 푸엔테스의 멕시코는 두 가지 시간을 동시에 산다. 필리베르토가 벌어지는 일에 공포를 느끼므로, 이 이야기는 엄밀한 마술적 사실주의라기보다 환상 문학이다.</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · 주제: el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "돌이 살로",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "훌리오 코르타사르, Final del juego(1956): 두 평면, 한 남자",
    body: `
      <p class="lede">오토바이를 탄 젊은 남자가 길을 건너는 여자를 피하려다 사고를 당한다. 팔이 부러져 병원에 누운 그는 자신이 모테카족이 되어 늪과 정글을 지나 달아나는 꿈을 꾼다. 아스테카인들이 제물로 쓸 포로를 잡으려고 벌이는 “꽃 전쟁”, 곧 <i>guerra florida</i>에 쫓기고 있다.</p>
      <p>이야기는 그림의 단계들처럼 두 평면을 번갈아 보여 준다. 사고, 병원, 정글, 병원, 도주, 돌. 각 평면은 다른 평면에서 깨어나며, 둘 사이의 이음매는 감각적이다. 냄새, 열, 더위, 반듯이 누운 자세. 이것이 이 이야기에 대한 CED의 용어다. <i>ambiente</i>, <i>atmósfera</i>, <i>sinestesia</i>, <i>suspenso</i>.</p>
      <p>제사(題詞)가 이야기가 시작되기 전에 틀을 정해 준다.</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>끝에 반전이 온다. 제단의 돌 위에 반듯이 누운 모테카는 진짜 꿈은 다른 쪽이었음을 깨닫는다. 거대한 도시, 다리 사이에서 윙윙거리는 금속 곤충. 그림에서 매 반복이 끝날 때 그렇듯 두 평면이 자리를 바꾼다. 현대 세계를 현실이라고 믿은 독자는 허를 찔린다.</p>
      <p>이것이 붐의 능동적인 독자가 하는 일이다. 코르타사르는 우리가 짐작하게 만든 다음 바로잡는다. 순환 구조는 아스테카의 시간과 현대의 시간을 잇는다. 한 남자가 둘로 갈라지는 <i>desdoblamiento</i>는 이 이야기를 “Borges y yo”, “Chac Mool”과 이어 준다.</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · 주제: el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "두 평면과 반전",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "가브리엘 가르시아 마르케스, Los funerales de la Mamá Grande(1962): 마을의 시선 아래의 존엄",
    body: `
      <p class="lede">가난한 여자와 열두 살 난 딸이 둘 다 상복을 입고 바나나 농장 지대를 지나는 기차를 타고, 아는 사람 하나 없는 무더운 마을에 간다. 모든 것이 닫힌 시에스타 시간에 도착해, 묘지 열쇠를 부탁하러 사제관으로 간다.</p>
      <p>독자는 이유를 아주 천천히 알게 된다. 일주일 전, 혼자 사는 한 과부가 밤에 문을 억지로 열려던 젊은 남자를 총으로 쏘았다. 그는 이 여자의 아들 카를로스 센테노로, 권투선수였다가 도둑이 되었고, 이름 없이 이 마을 묘지에 누워 있다. 불안해하는 사제가 그녀에게 질문한다. 그녀는 부끄러움도 눈물도 없이 대답한다. 그녀가 내놓는 단 하나의 설명은, 남이 먹어야 할 것은 절대 훔치지 말라고 아들을 가르쳤다는 것이다.</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>서술은 대부분 외적 시점(<i>narrador observador</i>)이다. 우리는 그녀의 고요함, 손, 딸에게 신발을 신기는 모습을 보고 그녀의 슬픔과 존엄을 짐작한다. <i>ambiente</i>(더위, 텅 빈 거리, 시에스타)는 끝에 이르러 마을의 시선에 자리를 내준다. 사람들이 창가와 문가에 모여 지켜본다. 사제의 누이가 우산을 내민다. 어머니는 딸의 손을 잡고 거리로 걸어 나간다. 그림에서는 그녀가 걷는 동안 창마다 구경꾼이 가득 찬다.</p>
      <p>CED는 이 이야기를 <i>las divisiones socioeconómicas</i>, <i>el sistema patriarcal</i>과 묶는다. 마을과 교회에 맞선 가난한 이방인이다. 이 이야기의 <i>realismo</i>와 <i>verosimilitud</i>도 눈여겨볼 만하다. <i>Cien años de soledad</i>의 작가가 쓴 글인데 마술이 전혀 없다.</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · 주제: las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "시에스타 시간의 걸음",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "가르시아 마르케스(1968; La increíble y triste historia… 수록, 1972): 새로 만들어진 마을",
    body: `
      <p class="lede">황량한 곶의 아이들이 해변에 떠밀려 온 익사체를 발견한다. 그는 어떤 남자보다 무겁고 어떤 문보다 키가 크다. 약 ${M.HOUSES}가구가 사는 마을의 여자들이 그를 씻기다가, 그가 자기들이 본 중 가장 잘생긴 남자이기도 하다는 것을 알게 된다.</p>
      <p>여자들은 그의 삶을 상상한다. 이름은 에스테반이 틀림없다고 정하고, 그에게 옷을 지어 주고, 그가 이 집들의 문을 지나려면 얼마나 몸을 숙여야 했을지 그려 본다. 처음에 남자들은 질투하고 초조해한다. 그러다 그들도 마음이 기운다. 마을은 할 수 있는 가장 성대한 장례를 치러 주고, 자기들 가운데서 그의 친척을 골라 주고, 그를 바다로 돌려보낸다.</p>
      <p>변화가 핵심이다. 에스테반 이후 마을 사람들은 자기 집이 너무 좁고 마당이 휑하다는 것을 안다. 집을 밝은 색으로 칠하고, 문을 넓히고, 절벽에 꽃을 심어, 지나가는 배들이 이곳을 알아보게 하려 한다. 그림에서는 마을 사람들이 바라보는 동안 익사자가 점점 커지고, 이어 집들이 다시 칠해지고 넓어진다. 이야기의 마지막 말은 이 마을을 “el pueblo de Esteban”이라고 부른다.</p>
      <p>이것은 가장 순수한 형태의 <i>realismo mágico</i>이며, 결코 의심하지 않는 <i>narrador observador</i>가 들려준다. 중심 장치는 <i>hipérbole</i>(과장법)다. 그의 크기, 그의 아름다움, 여자들의 슬픔이 끝없이 커지고, 이 과장이 <i>el individuo y la comunidad</i>라는 주제를 실어 나른다. 이방인은, 죽은 사람이라 해도, 공동체가 스스로를 보는 방식을 바꿀 수 있다. 부제는 이것을 “un cuento para niños”라고 부른다.</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · 주제: las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "익사자와 마을",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "이사벨 아옌데, Cuentos de Eva Luna(1989): 말의 힘",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · 주제: la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "모두를 위한 연설, 한 사람을 위한 두 낱말",
  },
  {
    kicker: "3.A", title: "텍스트 비교 글쓰기", sub: "Q4: 필수 작품과 한 번도 본 적 없는 작품",
    body: `
      <p class="lede">네 번째 자유 응답 문제는 하나의 주제에 대한 두 텍스트를 준다. 필수 작품의 발췌문과 목록에 없는 텍스트다. 각각이 주제를 어떻게 전개하는지, 각 텍스트에서 문학적 장치를 최소한 하나씩 분석하며 비교하는 데 약 ${M.EXAM.q4Min}분이 주어진다. ${M.EXAM.q4Pts}점 만점이며 내용 1–5점, 언어 1–5점이다. 답안은 스페인어로 쓴다.</p>
      <p>공유저작물인 시, 루벤 다리오의 “Lo fatal”과 주제 <i>la introspección</i>으로 연습해 보자.</p>
      ${poem(M.FATAL, "루벤 다리오, “Lo fatal”, <i>Cantos de vida y esperanza</i>(1905)")}
      <p>먼저 각 텍스트에서 장치를 표시한다(빨간 줄). 다리오에서는 첫 비교가 있다. 거의 또는 전혀 느끼지 못하는 나무와 돌을 부러워한다(“no hay dolor más grande que el dolor de ser vivo”). 그다음 <i>polisíndeton</i>, 곧 “y … y … y”의 연쇄가 쉴 틈 없이 두려움 위에 두려움을 쌓는다. 그리고 끝에서의 열린 질문. “Borges y yo”에서는 자아가 “yo”와 “Borges”로 갈라지는 <i>desdoblamiento</i>와 마지막 줄의 역설이다.</p>
      <p>둘째, 모든 장치를 주제와 연결하고(호를 파란 블록으로), 비교한다. 두 화자 모두 자신을 들여다보고 자기 인식이 아프다는 것을 발견한다. 다리오의 화자는 의식이 있다는 것 자체로 괴로워하고, 보르헤스의 서술자는 자신과 구별할 수 없는 공적 인물이 되어 가는 것으로 괴로워한다. 둘 다 불확실함으로 끝난다. “¡y no saber a dónde vamos, / ni de dónde venimos!”와 “no sé cuál de los dos…”.</p>
      <p>셋째, 주제문: 요약 두 개가 아니라 비교여야 한다.</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "두 텍스트, 하나의 주제",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "종이 부조로 만든 라틴아메리카: 이 단원의 작가들이 살며 글을 쓴 곳.", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "지금 불이 켜진 작품의 나라, 빨간색으로 솟아오른다.", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "이야기들의 출신지, 또는 배경 가까운 곳.", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `작품을 첫 출간 연도순으로 나열, ${M.TL.from}–${M.TL.to}. 붐의 십 년은 파란색.`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "사적인 자아: 부에노스아이레스를 걷고 살아가는 사람.", facts: () => [["그가 좋아하는 것", "모래시계, 지도, 커피, 스티븐슨"]] },
  borges: { text: "명성 속에서 자란 공적인 작가: 인명사전에 실린 이름.", facts: () => [["그가 얻는 것", "배우의 소품이 되어 버린 취향들"]] },
  pagina: { text: "우리가 읽는 이 페이지: 둘 중 한 사람이 썼지만 서술자는 누구인지 말하지 못한다.", facts: () => [['device', 'paradoja']] },
  gustos: { text: "서술자의 취향이 하나씩 Borges에게 넘어간다.", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "끝내 대답되지 않는 마지막 줄의 질문.", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `달만의 두 할아버지: 독일인 목사 요하네스 달만(${M.SUR.arrived}년 도착)과 국경에서 창에 찔린 프란시스코 플로레스. 그는 criollo 쪽을 택한다.`, facts: () => [['blue', "유럽, 책"], ['red', "criollo의 과거"]] },
  ciudad: { text: "부에노스아이레스: 그가 일하는 도서관, 거의 죽을 뻔한 요양원.", facts: () => [["상징함", 'civilización']] },
  tren: { text: "남쪽으로 가는 기차: 도시를 벗어나 시간을 거슬러 간다.", facts: () => [["그가 읽는 것", "천일야화"]] },
  llanura: { text: "평원: almacén, 늙은 가우초, 단검, 결투.", facts: () => [["상징함", "barbarie, 그리고 그가 선택한 죽음"]] },
  dahlmann: { text: "후안 달만, 자신의 criollo 할아버지가 되기를 꿈꾸는 사서.", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "두 번째 읽기: 어쩌면 그는 요양원에서 죽어 가며, 자기가 원했을 죽음을 꿈꾸는 것인지도 모른다.", facts: () => [['support', "요양원의 세부가 남쪽에서 되풀이된다"]] },
  camino: { text: "밤길, 언덕에서 토나야 쪽으로.", facts: () => [['light', "달빛뿐"]] },
  tonaya: { text: "의사가 있는 토나야: 걸음의 끝.", facts: () => [['state', "Jalisco"]] },
  luna: { text: "달: 아버지가 걷는 빛이자, 둘의 하나뿐인 그림자를 드리우는 빛.", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "저주하는 아들을 업은 늙고 지친 아버지.", facts: () => [["그가 아들을 업고 간다", "죽은 어머니를 위해"]] },
  hijo: { text: "아버지의 어깨 위의 이그나시오: 도둑이자 살인자, 말이 없고, 도착하기 전에 이미 죽었을 것이다.", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "더 이상 ~않는다" : 'barely']] },
  perros: { text: "짖는 소리: 그것이 뜻하던 희망이 사라진 뒤인 맨 끝에야 들린다.", facts: () => [["의 상징", "도움, 마을, 희망"]] },
  casa: { text: "멕시코시티에 있는 필리베르토의 집과 그 지하실.", facts: () => [["신이 사는 곳", "지하실"]] },
  agua: { text: "새는 배관에서 흘러나온 물: 비의 신의 원소로, 조각상에 생명을 불어넣는다.", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "라라구니야에서 복제품으로 산 Chac Mool: 돌에서 이끼로, 그리고 살로.", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "아카풀코: 필리베르토는 바다로 달아나 거기서 익사한다.", facts: () => [["구하는 방법", "일기를 읽는 그의 친구"]] },
  filiberto: { text: "공무원이자 수집가인 필리베르토, 그의 일기가 안쪽 이야기다.", facts: () => [['narration', "친구의 틀 속에 있는 일기"]] },
  diario: { text: "친구가 읽는 일기: 두 가지 읽기를 열어 두는 틀.", facts: () => [['readings', "광기, 또는 그 신은 실재한다"]] },
  ciudad2: { text: "도시와 병원: 오토바이, 충돌, 병동.", facts: () => [["처음에는 이렇게 읽힌다", 'reality']] },
  selva: { text: "guerra florida의 정글, 그리고 신전 꼭대기의 돌.", facts: () => [["처음에는 이렇게 읽힌다", "꿈"]] },
  hombre: { text: "한 남자, 두 세계. 각각이 서로에게서 깨어난다.", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "장면의 순서: 도시는 파랑, 정글은 빨강.", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "시에스타로 문을 닫은 마을.", facts: () => [['hour', "이른 오후"]] },
  casacural: { text: "사제관, 그녀가 묘지 열쇠를 부탁하는 곳.", facts: () => [["그녀가 부탁하는 것", "la llave del cementerio"]] },
  tren2: { text: "바나나 농장을 지나는 기차.", facts: () => [['passengers', "어머니와 딸"]] },
  madre: { text: "어머니: 상복을 입고, 꼿꼿하고, 아들을 부끄러워하지 않는다.", facts: () => [["그녀의 아들", "Carlos Centeno"]] },
  nina: { text: "열두 살 난 딸, 꽃을 들고 있다.", facts: () => [["그녀가 들고 가는 것", "무덤에 놓을 꽃"]] },
  mirada: { text: "창가에 선 마을: 호기심과 판단.", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "황량한 곶, 그리고 에스테반을 데려왔다가 도로 데려가는 바다.", facts: () => [['before', "꽃도 없고, 좁은 문"]] },
  aldea: { text: `약 ${M.HOUSES}가구의 마을, 그 이후 다시 칠하고 넓혔다.`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "익사자 에스테반: 몸이 된 과장법.", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "그를 씻기고, 이름을 지어 주고, 삶을 상상하는 여자들.", facts: () => [["그들이 이름을 지어 준다", "Esteban"]] },
  belisa: { text: "벨리사 크레푸스쿨라리오, 말을 파는 사람.", facts: () => [["그녀가 파는 것", "시, 편지, 욕설, 꿈"]] },
  coronel: { text: "대통령이 되고 싶어 하다가 그녀를 잊지 못하게 된 대령.", facts: () => [["그의 부하", "el Mulato"]] },
  discurso: { text: "그녀가 그에게 써 주는 연설: 군중을 위한 공적인 말.", facts: () => [['effect', "군중이 마음을 얻는다"]] },
  pueblo2: { text: "연설을 듣는 군중.", facts: () => [["그들이 듣는 것", "연설이지, 두 낱말이 아니다"]] },
  dospalabras: { text: "두 개의 비밀 낱말, 그녀의 선물: 독자에게는 끝내 밝혀지지 않는다.", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "다리오, “Lo fatal”(1905): 필수 목록에 없음. 빨강: 장치가 있는 줄.", facts: () => [['devices', "비교, polisíndeton, 열린 질문"]] },
  borgesyo: { text: "“Borges y yo”에 대한 여러분의 메모: 시험에서는 발췌문이 주어지지만, 여기서는 여러분의 요약.", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "문제가 제시하는 주제: la introspección. 모든 장치가 이 주제와 연결된다.", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "주제문: 두 텍스트가 주제를 어떻게 전개하는지 비교하는 한 문장.", facts: () => [['scored', `내용 1–5, 언어 1–5`]] },
};
