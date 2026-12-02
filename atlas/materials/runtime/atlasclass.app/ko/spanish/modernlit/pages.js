// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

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
    kicker: "5장", title: "La Generación del 98 y el Modernismo", sub: "사라진 제국, 문학의 새로운 대륙",
    body: `
      <p class="lede">${M.WAR.start}년, 스페인은 미국과의 짧은 전쟁에서 패했고, 그와 함께 제국의 마지막 자락도 잃었습니다. 파리 조약으로 ${M.WAR.lost.join(', ')}을(를) 넘겨주었습니다. 스페인 사람들은 이 사건을 그냥 “el Desastre”(대재앙)라고 불렀습니다.</p>
      <p>대서양 양쪽의 작가들이 그해에 응답했습니다. 스페인에서는 훗날 ${es("Generación del 98")}(으)로 불린 집단이 안으로 눈을 돌려, 스페인은 무엇이었고 무엇을 믿었으며 무엇이 남았는지 물었습니다. 10년 전부터 ${es("Modernismo")}(이)라는 새로운 시가 시작된 스페인어권 아메리카에서는, 작가들이 자기들의 아메리카가 무엇이며 북쪽에서 떠오르는 강대국에 무엇을 빚졌고 무엇을 두려워해야 하는지 물었습니다.</p>
      <p>그림은 이 단원을 지도로 보여 줍니다. 파란색은 스페인, 빨간색은 ${M.WAR.treaty}에 잃은 쿠바와 푸에르토리코(필리핀과 괌은 이 지도 밖에 있습니다), 그리고 필수 작품 다섯 편이 나온 곳입니다. 호세 마르티는 쿠바와 망명지 뉴욕에서 썼고, 루벤 다리오는 니카라과에서 태어났으며, 안토니오 마차도와 미겔 데 우나무노는 카스티야에서 썼고, 우루과이에서 태어난 오라시오 키로가는 아르헨티나 미시오네스의 정글을 배경으로 이야기를 썼습니다.</p>
      <p>필수 읽기 작품은 마르티의 에세이 “Nuestra América”(${W.marti.y}), 다리오의 시 “A Roosevelt”(${W.roosevelt.y}), 마차도의 시 “He andado muchos caminos”(${W.machado.y}), 키로가의 단편 “El hijo”(${W.quiroga.y}), 우나무노의 중편 소설 <i>San Manuel Bueno, mártir</i>(${W.unamuno.y})입니다. CED는 이 단원에 약 ${M.PERIODS[0]}–${M.PERIODS[1]}차시를 배정합니다.</p>
      <p>모든 단원과 마찬가지로, 이 과목은 작품마다 다섯 가지를 요구합니다. 주제, 문학적 장치와 그 효과, 장르, 작품이 시대나 사조를 어떻게 반영하는지, 그리고 작품을 빚어낸 맥락입니다. 시험의 선택형 문항 ${M.EXAM.mcq}개(그중 ${M.EXAM.listen}개는 오디오)와 서술형 문항 ${M.EXAM.frq}개가 이 다섯 가지를 모두 스페인어로 평가합니다.</p>
`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "1898년과 이 단원의 작가들",
  },
  {
    kicker: "2.C", title: "두 개의 사조", sub: "아메리카의 모데르니스모, 스페인의 98세대",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "모데르니스모와 98세대, 1880–1940",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "호세 마르티, 1891년: 거인이 오기 전에 자신을 알라",
    body: `
      <p class="lede">“Nuestra América”는 에세이(${es('ensayo')})로, 쿠바의 시인이자 1895년 쿠바 독립을 위해 싸우다 죽게 될 망명자 호세 마르티가 ${W.marti.y}년 1월 뉴욕과 멕시코시티에서 발표했습니다. 주장은 이렇습니다. 스페인어권 아메리카의 젊은 공화국들은 수입한 모델이 아니라 자기 민족을 알고 그 앎으로 다스려야 하며, 자신들을 모르는 강력한 이웃에 맞서 단결해야 합니다.</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "호세 마르티, “Nuestra América”(1891)")}
      <p>이 에세이는 ${es('metáforas')}(은유)로 논증합니다. 바람 부는 대로 흩어진 “pueblo de hojas”(잎사귀 민족)는 줄지어 선 나무가 되어야 합니다. 단결이 곧 방어입니다. “gigante de las siete leguas”(일곱 리그 거인)는 한 걸음에 일곱 리그를 가는 동화 속 장화에서 따온 말로, 마르티가 워싱턴 범미 회의(1889–90)에서 야심을 지켜본 미국을 가리킵니다. 안에서는 “detrás de cada árbol”(나무 뒤마다) 기다리는 ${es('tigre')}이(가) 위험입니다. 공화국 안에 계속 살아 있는 식민지의 과거입니다(“La colonia continuó viviendo en la república”).</p>
      <p>처방은 자기 인식입니다. “El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” 세계를 접붙일 수는 있지만 “pero el tronco ha de ser el de nuestras repúblicas”. 시큼한 포도주마저 자부심입니다. “El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>이 작품의 CED 용어는 ${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}입니다. 주제는 ${es("las sociedades en contacto")}, ${es("el imperialismo")}, ${es("el nacionalismo y el regionalismo")}입니다. 논증을 끌고 가는 대조에 주목하세요. “el libro importado”와 “el hombre natural”, “la falsa erudición”과 “la naturaleza”입니다.</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}
`,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "나무들이 줄을 맞춰 서다",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "루벤 다리오, 1904년: 사냥꾼에게 부르는 돈호법",
    body: `
      <p class="lede">다리오는 미국이 파나마의 콜롬비아 분리 독립을 지원해 운하를 건설한 이듬해인 ${M.POEM_YEAR}년에 “A Roosevelt”를 썼고, <i>Cantos de vida y esperanza</i>(${M.BOOK_YEAR})에 실었습니다. 이 시는 정치로 향한 ${es("Modernismo")}입니다.</p>
      ${poem(ROOSEVELT, "루벤 다리오, “A Roosevelt”, <i>Cantos de vida y esperanza</i>(1905), 1–8행")}
      <p>시 전체가 ${es('apóstrofe')}(돈호법)입니다. 시적 화자가 대형 동물 사냥꾼 “Cazador”, 곧 시어도어 루스벨트에게 곧장 말을 겁니다. 그의 초상은 ${es('antítesis')}와(과) ${es('paradojas')}(으)로 쌓아 올립니다. “Primitivo y moderno, sencillo y complicado”, “un algo de Washington y cuatro de Nemrod”(성경 속 사냥꾼 왕). 그는 “la América ingenua”의 “el futuro invasor”입니다.</p>
      <p>그러다 시는 “No.”라는 한마디와 “Mas”에서 방향을 틀어 “la América nuestra”로 답합니다. 시인 왕 네사우알코요틀과 모크테수마부터 “la América católica, la América española”에 이르기까지, 미국에는 없는 것들을 길게 ${es('enumeración')}합니다. 이미지는 신화적이고 감각적이며(“vive de luz, de fuego, de perfume, de amor”), 안데스는 미국이 움직일 때 “vértebras enormes”가 떠는 몸이 됩니다(${es('prosopopeya')}, 의인화). 자유의 여신상은 “levanta su antorcha en Nueva York”하여 “el camino de la fácil conquista”를 비춥니다. 자유가 반어적인 ${es('símbolo')}이(가) 됩니다.</p>
      <p>마지막 행이 일격을 가합니다. “Y, pues contáis con todo, falta una cosa: Dios!” 그림은 두 절반을 쌓아 올립니다. 미국은 파란색, “la América nuestra”는 빨간색이며, 파란 더미에는 빈자리가 하나 있습니다.</p>
      <p>형식: 대부분 ${es('alejandrinos')}(14음절, 7 + 7)에 더 짧은 행이 섞이며, 휘트먼을 닮은 자유로운 움직임을 CED는 ${es("verso libre")}(으)로 꼽습니다. 주제: ${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}.</p>
`,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "쌓아 올린 두 아메리카",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "안토니오 마차도: 두 부류의 사람을 본 나그네",
    body: `
      <p class="lede">안토니오 마차도(세비야, 1875 – 콜리우르, 1939)는 이 시를 첫 시집 <i>Soledades</i>(1903)의 확장판인 <i>Soledades. Galerías. Otros poemas</i>(${W.machado.y})에 실었습니다. 화자는 세상을 두루 보고 사람들을 두 부류로 나누는 여행자입니다.</p>
      ${''}${poem(M.MACHADO, "안토니오 마차도, “He andado muchos caminos”, <i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>형식은 옛 발라드의 것입니다. ${M.MACHADO.filter(Boolean).length} ${es('octosílabos')}에 짝수 행마다 ${M.ASSONANCE}의 ${es("rima asonante")}이(가) 있습니다(veredas, riberas, tristezas, negra…). 그림은 첫 행을 셉니다. “He‿an-da-do-mu-chos-ca-mi-nos”는 “He andado”가 ${es('sinalefa')}(으)로 이어지면 8음절이고, 마지막 강세는 일곱 번째에 옵니다.</p>
      <p>시작은 ${es('hipérbole')}(과장법)입니다. “cien mares”, “cien riberas”. 이어 두 부류가 나옵니다. 나쁜 사람들은 오만하고 침울하며 “borrachos de sombra negra”(포도주가 아니라 어둠에 취한 ${es('metáfora')}), 그리고 “pedantones al paño”, 곧 “miran, callan y piensan / que saben”하는 숨은 감시자들입니다. 이들에 대한 판결은 지면에 홀로 선 두 행짜리 연입니다. “Mala gente que camina / y va apestando la tierra…”</p>
      <p>좋은 사람들은 “danzan o juegan”하고, “sus cuatro palmos de tierra”를 일구며, 포도주가 있는 곳에서는 포도주를, 없는 곳에서는 “agua fresca”를 마시고, 끝에는 “descansan bajo la tierra”합니다. “Tierra”는 세 연을 닫습니다. 그들이 일구는 땅뙈기, 나쁜 사람들이 더럽히는 대지, 그리고 무덤입니다. 소박한 사람들은 시간과 죽음과 조화롭게 삽니다. 이것이 시의 조용한 윤리이며, 그 세대가 마을에서 찾기를 바랐던 98년 스페인에 대한 ${es('símbolo')}입니다.</p>
      <p>CED 용어: ${es("hipérbole, alusión, imagen, símbolo, metáfora")}. 주제: ${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}.</p>
`,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "8음절 시행과 길",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "미겔 데 우나무노, 1931년: 믿을 수 없었던 사제",
    body: `
      <p class="lede">살라망카 대학 총장이던 우나무노(빌바오, 1864 – 살라망카, 1936)는 이 중편 소설을 1930년에 쓰고 ${W.unamuno.y}년에 출간했습니다. 98세대의 위대한 의심의 책입니다. (미국에서는 아직 저작권이 있어 이 페이지는 작품을 인용하지 않고 설명합니다.)</p>
      <p><b>액자.</b> 화자는 ${es("Ángela Carballino")}이며, 여러 해 뒤 발베르데 데 루세르나 마을의 주임 사제 돈 마누엘에 대한 회고록을 씁니다. 짧은 에필로그에서 스스로 저자라 칭하는 두 번째 목소리가, 원고가 자기 손에 들어왔고 있는 그대로 출간했다고 말합니다. 이 액자가 ${es('metaficción')}(메타픽션)입니다. 소설은 쓰이고 전해지는 자기 모습을 보여 주며, 성인에 관한 이야기를 어디까지 믿을 수 있는지 독자에게 묻습니다(${es("narrador fidedigno o no fidedigno")}).</p>
      <p><b>비밀.</b> 돈 마누엘은 성인으로 사랑받습니다. 일하고, 위로하고, 다툼을 풀어 줍니다. 그러나 온 마을이 신경을 외울 때 “creo en la resurrección de la carne y la vida perdurable”에서 그의 목소리는 잦아듭니다. 아메리카에서 회의주의자가 되어 돌아온 안헬라의 오빠 라사로는 그 이유를 알게 됩니다. 돈 마누엘은 영생을 믿지 않으면서도, 사람들의 삶을 견딜 만하게 해 준다고 생각해 그들의 믿음을 살려 둡니다. 그는 그 거짓의 ${es('mártir')}입니다.</p>
      <p><b>상징으로서의 배경.</b> 마을은 호수와 산 사이에 있습니다. 산은 믿음과 인내를, 물에 잠긴 마을이 있다고 전해지는 고요한 호수는 의심과, 돈 마누엘이 숨기는 수면 아래의 삶을 나타냅니다. 그림은 이야기의 세 겹 액자를 쌓고(안헬라의 회고록은 파란색), 그 위에 호수, 산, 가라앉은 집들을 놓습니다.</p>
      <p>CED 용어: ${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}. 주제: ${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}. 2025년에는 소설이라는 장르와 20세기 초 스페인에 관한, 시험의 단일 텍스트 에세이(3번)의 작품이었습니다.</p>
`,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "호수, 산, 그리고 이야기하는 사람",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "오라시오 키로가, 1928년: 아버지, 한 발의 총성, 그리고 행복한 귀갓길",
    body: `
      <p class="lede">오라시오 키로가(우루과이 살토, 1878 – 부에노스아이레스, 1937)는 ${es('modernista')}(으)로 출발해 리오데라플라타 지역 최고의 단편 작가가 되었고, 수년간 미시오네스의 정글에서 살았습니다. “El hijo”(${W.quiroga.y})는 그곳의 어느 여름날 하루를 그립니다.</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "오라시오 키로가, “El hijo”(1928), 도입부")}
      <p>홀아비 아버지가 ${M.SON_AGE}살 아들이 혼자 엽총을 들고 사냥하러 가도록 허락합니다. 그렇게 훈련시켜 왔기 때문입니다. 아버지는 시력이 약하고 환각을 겪은 적이 있습니다. 한 번은 작업장에서 아이가 죽는 것을 “봤습니다”. 그는 열 시에 총소리를 한 번 듣습니다. 정오가 지나고 열두 시 반이 되어도 아이는 돌아오지 않습니다. 아버지는 숲으로 들어가지만, 아이 이름을 부르기가 두렵습니다. 부르는 것이 “la confesión de su muerte”(아이의 죽음을 인정하는 것)이 되기 때문입니다. 마침내 샛길에서 나오는 아들을 보고 껴안은 뒤, 둘은 함께 집으로 걸어갑니다. 아버지는 미소를 짓습니다.</p>
      <p>그러다 마지막 단락이 모든 것을 뒤집습니다. “Sonríe de alucinada felicidad… Pues ese padre va solo.” 아들은 철조망에 얽힌 채 울타리 말뚝 곁에 누워 있고, “muerto desde las diez de la mañana”입니다. 행복한 결말은 환각이었습니다. 그림은 시계를 따라갑니다. 열 시의 총성, 그때부터 울타리에 있는 빨간 소년, 그리고 귀갓길에 아버지가 곁에 상상하는 파란 아들입니다.</p>
      <p>서술은 현재 시제로 아버지의 마음에 가까이 붙어 있습니다(그의 ${es("fluir de conciencia")}, 곧 의식의 흐름으로 미끄러져 들어가는 3인칭 화자). 그래서 독자는 그의 희망과 ${es('desdoblamiento')}, 곧 그가 보는 것과 실제 사이의 괴리를 함께 겪습니다. 자연은 의인화됩니다(${es('prosopopeya')}). 자연이 “se siente satisfecha”하고, 나중에는 “se halla detenida… esperándolo”합니다. CED는 ${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")}와(과) ${es('metaficción')}도 꼽습니다. 주제: ${es("las relaciones familiares; la construcción de la realidad")}.</p>
`,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "여름날 하루, 시계를 따라",
  },
  {
    kicker: "5.B", title: "시험에서: 텍스트 설명", sub: "저자, 시대, 주제를 한 단락으로",
    body: `
      <p class="lede">서술형 1번은 약 15분짜리 단답입니다. 페이지 어디에도 이름이 나오지 않는 필수 작품의 발췌문을 읽습니다. 스페인어로 한 단락에서 <b>저자</b>와 <b>시대</b>를 밝히고, 주어진 <b>주제</b>가 작품 전체와의 관계 속에서 발췌문에서 어떻게 전개되는지 설명합니다.</p>
      <p>채점은 ${M.EXAM.q1Pts}점 만점이며, 내용 1–3점과 언어 1–3점을 각각 응답 전체로 판단합니다. 내용에서 3점을 받으려면 관련 근거로 주제의 전개를 설명하고 시대를 정확히 밝혀야 합니다(저자는 밝히면 좋지만 3점에 필요한 것은 시대입니다). 문제의 지시를 그대로 되풀이하기만 하면 0점입니다.</p>
      <p>“El hijo”의 마지막 줄을 주제 ${es("la construcción de la realidad")}(으)로 살펴봅시다. 주제를 쌓아 올리는 구절들(그림에서 빨간색)을 모으세요. “alucinada felicidad”, “se apoya en el vacío”, “muerto desde las diez de la mañana”. 저자와 시대를 밝힙니다(오라시오 키로가, 20세기 초, ${es("Modernismo")} 이후에 쓴 우루과이 작가). 그다음 설명합니다. 발췌문은 아버지의 귀갓길 전체가 그의 마음이 만든 것임을 보여 주며, 서술자가 환각을 경고했던 이야기의 시작과 연결됩니다.</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>두 가지 습관이 차이를 만듭니다. 짧은 구절을 인용하고 각각이 하는 일을 말하세요. 그리고 문제가 요구하는 대로, 한 문장으로 발췌문을 작품 전체와 연결하세요.</p>
`,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "근거, 저자와 시대, 주제",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "1898년의 스페인: 미국과의 전쟁이 1492년에 시작된 제국의 남은 부분을 끝냈습니다.", facts: () => [['war', `${M.WAR.start}`], ['treaty', `파리, ${M.WAR.treaty}년 12월 10일`]] },
  colonies: { text: "쿠바와 푸에르토리코, 1898년에 스페인이 잃은 카리브해 식민지. 필리핀과 괌도 함께 양도되었습니다.", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "이 단원의 작가들이 살며 글을 쓴 곳.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `${M.TL.from}–${M.TL.to}년, 5년마다 눈금.`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "모데르니스모: 스페인어권 아메리카에서 탄생. 음악, 색채, 세계주의적 문화, 이어서 히스패닉 정체성.", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "루벤 다리오"]] },
  noventa: { text: "98세대: “대재앙” 이후 카스티야, 역사, 신앙, 의심을 다룬 스페인 작가들.", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "필수 작품 다섯 편, 각각 출간 연도에 서 있습니다.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "에세이의 아메리카: 리오브라보에서 파타고니아까지의 공화국들.", facts: () => [["지은이", "호세 마르티"], ['published', `${W.marti.y}년 1월`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” 단결이 곧 방어.", facts: s => [["줄지어", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "일곱 리그 장화를 신은 거인: 스페인어권 아메리카를 모르는 이웃, 미국.", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”: 공화국 안에 계속 살아 있는 식민지의 습관.", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "시가 그린 미국의 초상: 강하고, 교양 있고, 부유하며, 헤라클레스와 맘몬을 숭배합니다.", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”: 오래된 시, 고대 제국, 가톨릭과 스페인어, “de Amor”로 삶.", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "마지막 행: “Y, pues contáis con todo, falta una cosa: Dios!” 하느님만 빼고 다 있습니다.", facts: () => [['device', "시의 마지막 대조"]] },
  poet: { text: "시적 화자는 루스벨트를 “tú”라고 부르다가, 나중에는 미국을 “vosotros”라고 부릅니다. 돈호법입니다.", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "마차도의 시를 한 행씩. 파란색은 짝수 행으로, 모음운 é-a를 공유합니다.", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `첫 행의 음절 수: ${M.SYL}음절, 마지막 강세는 ${M.STRESS}번째(빨간색).`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”: 나그네이자 목격자인 화자.", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "오만한 사람, 침울한 사람, 숨어 있는 아는 체하는 사람들: “Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "춤추고, 손바닥만 한 땅을 일구고, 마침내 “bajo la tierra” 쉬는 소박한 사람들.", facts: () => [["그들이 일한다", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "세 겹의 액자: 돈 마누엘의 삶을 감싼 안헬라의 회고록을 감싼 저자의 에필로그.", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "호수: 전설 속 물에 잠긴 마을 위의 고요한 물. 의심, 그리고 숨겨진 것.", facts: () => [["의 상징", "의심, 숨겨진 깊이"]] },
  village: { text: "호수 밑에 있다고 하는 마을: 돈 마누엘의 비밀처럼 묻힌 삶.", facts: () => [['', "마을 사람들이 전하는 전설"]] },
  mountain: { text: "호수 위의 산: 믿음과 인내, 의심 위에 서 있음.", facts: () => [["의 상징", 'faith']] },
  manuel: { text: "돈 마누엘: 성인으로 사랑받지만 “la resurrección de la carne y la vida perdurable”에서는 침묵합니다.", facts: () => [['secret', "그는 영생을 믿을 수 없다"]] },
  angela: { text: "화자 안헬라 카르바이노: 그가 죽고 여러 해 뒤 기억을 더듬어 그의 삶을 씁니다.", facts: () => [["시점", "1인칭, 목격자"]] },
  monte: { text: "미시오네스: “un poderoso día de verano”, 숲, 늪지, 붉은 오솔길.", facts: () => [['time', "하루, 세 시 십 분 전"]] },
  workshop: { text: "작업장: 아버지가 한때 아들이 총알에 맞아 죽는 것을 “봤던” 곳. 첫 번째 환각.", facts: () => [["그는", "허리띠 버클을 줄질하고 있었다"]] },
  fence: { text: "철조망 울타리. 총을 든 채 넘다가 소년이 넘어졌습니다.", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "아버지: “sin otra fe ni esperanza que la vida de su hijo”인 홀아비.", facts: s => [['now', tNow(s)]] },
  son: { text: `아들, ${M.SON_AGE}살, 생테티엔 총을 들고 나감. 빨간색은 아들이 실제로 있는 곳.`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "울타리에서" : 'hunting']] },
  ghost: { text: "아버지가 돌아오는 것을 보고 함께 집으로 걸어가는 아들: 환각. “Pues ese padre va solo.”", facts: () => [["그가 말한다", '“Piapiá…”']] },
  clock: { text: "이야기의 시계: 열 시의 총성, 정오, 열두 시 반, 세 시.", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "“El hijo”의 마지막 줄, 인쇄된 그대로. 빨간색은 근거로 쓰인 세 구절.", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "1단계: 근거를 정확히 인용하기.", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "2단계: 저자와 시대. 최고 내용 점수에 필요한 것은 시대입니다.", facts: () => [['author', "오라시오 키로가"], ['period', "20세기 초"]] },
  claim: { text: "3단계: 주제가 어떻게 전개되는지, 이야기 전체와 연결하기.", facts: () => [['scored', `내용 1–3 + 언어 1–3 = ${M.EXAM.q1Pts}`]] },
};
