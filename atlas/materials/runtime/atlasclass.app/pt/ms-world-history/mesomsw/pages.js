// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Mesopotâmia", sub: "a terra entre os rios",
    body: `
      <p class="lede">As primeiras cidades do mundo surgiram na Mesopotâmia, nome que em grego significa “a terra entre os rios”. Os rios são o ${blue("Tigre e Eufrates")}, no que hoje é o Iraque.</p>
      <p>A Mesopotâmia fica na extremidade leste do ${red("Crescente Fértil")}, um arco de boa terra agrícola que vai do golfo Pérsico até a costa do Mediterrâneo. A agricultura começou aqui e, por volta de ${bce(-3500)}, as aldeias agrícolas do sul, uma terra chamada <b>Suméria</b>, tinham se tornado cidades.</p>
      <p>Neste capítulo: como as pessoas cultivavam uma terra seca, como era a vida nas cidades da Suméria, a invenção da escrita e os impérios e as leis que vieram depois.</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "O Crescente Fértil",
  },
  {
    kicker: '2.1', title: "A terra entre os rios", sub: "cheias, lodo e irrigação",
    body: `
      <p class="lede">O sul da Mesopotâmia recebe pouquíssima chuva. Seus verões são quentes e secos. Mesmo assim, seu solo podia dar colheitas enormes, graças aos rios.</p>
      <ul class="rules">
        <li>A cada primavera, a neve derretia nas montanhas ao norte e os rios <b>transbordavam</b>. A cheia deixava para trás uma camada de lama rica chamada <b>lodo</b>, que tornava o solo fértil.</li>
        <li>Mas as cheias eram difíceis de prever. Em alguns anos eram pequenas demais; em outros, levavam embora campos e aldeias.</li>
        <li>Por isso os agricultores construíram <b>diques</b> (muros de terra ao longo do rio) para conter as cheias e cavaram <b>canais de irrigação</b> para levar água aos campos quando precisavam.</li>
      </ul>
      <p>Os canais exigiam muita gente trabalhando junta e alguém para planejar o trabalho, resolver as brigas por água e manter os canais limpos de lodo. Essa necessidade ajudou a dar origem a líderes e governos.</p>
      <p>Na figura, o rio transborda e deixa lodo; depois a comporta se abre e os canais levam ${red('water')} aos campos.</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "Um ano no rio",
  },
  {
    kicker: '2.2', title: "As cidades-estado da Suméria", sub: "muralhas, templos e classes sociais",
    body: `
      <p class="lede">A Suméria nunca foi um só país. Era um grupo de <b>cidades-estado</b>: cada uma era uma cidade e a terra agrícola ao redor, com seu próprio governante, seu próprio exército e seu próprio deus. Uruk, Ur e as outras muitas vezes lutavam por terra e água.</p>
      <ul class="rules">
        <li>Uma grossa muralha de tijolos de barro protegia cada cidade. A muralha de Uruk tinha cerca de ${M.URUK_WALL} km.</li>
        <li>No centro ficava um <b>zigurate</b>, um enorme templo em degraus. Os sumérios acreditavam que muitos deuses controlavam a natureza, e cada cidade honrava seu próprio deus no santuário do topo. O zigurate de Ur tinha uma base de cerca de ${M.ZIG.base[0]} por ${M.ZIG.base[1]} metros.</li>
        <li>Os historiadores acham que, no começo, sacerdotes lideravam muitas cidades. Mais tarde, os chefes de guerra se tornaram reis e diziam que os deuses os haviam escolhido.</li>
      </ul>
      <table class="data">
        <tr><th>classe social</th><th>o que faziam</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "Uma cidade-estado suméria",
  },
  {
    kicker: '2.3', title: "Escrita e invenções", sub: "o cuneiforme, a roda e mais",
    body: `
      <p class="lede">Os sumérios inventaram um dos primeiros sistemas de escrita do mundo, por volta de ${bce(M.WRITING)}. Ele começou como uma forma de guardar registros: quanto grão, quantas ovelhas, quem devia o quê.</p>
      <p>Os escritores, chamados <b>escribas</b>, pressionavam um junco cortado, o estilete, na argila molhada e depois deixavam a tábua secar até endurecer. Cada marca era feita de cunhas, por isso a escrita se chama <b>cuneiforme</b>, da palavra latina para “cunha”. Os escribas estudavam por anos em escolas. Com o tempo, o cuneiforme registrou leis, cartas, orações e histórias, como a <i>Epopeia de Gilgamesh</i>, sobre um rei de Uruk.</p>
      <table class="data">
        <tr><th>invenção</th><th>o que fazia</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "Cunhas pressionadas na argila",
  },
  {
    kicker: '2.4', title: "Os primeiros impérios", sub: "Sargão de Acádia e Hamurabi da Babilônia",
    body: `
      <p class="lede">Um <b>império</b> é uma terra com muitos povos e lugares sob um só governante. O primeiro da Mesopotâmia foi construído pela força.</p>
      <ul class="rules">
        <li><b>Sargão</b>, rei de Acádia, conquistou as cidades-estado da Suméria e as terras ao norte. Governou de cerca de ${bce(M.SARGON.from)} a ${bce(M.SARGON.to)} (essas datas são tradicionais e incertas). Seu Império Acádio foi um dos primeiros do mundo.</li>
        <li>Mais tarde, a cidade de <b>Babilônia</b> cresceu. Seu rei <b>Hamurabi</b> (governou por volta de ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)}) conquistou a maior parte da Mesopotâmia e fez da Babilônia uma grande cidade de comércio.</li>
      </ul>
      <p>Impérios surgiram e caíram várias vezes nessa terra aberta e plana, com poucas barreiras naturais para deter um exército. A figura os mostra um de cada vez, em ${red('red')}: as cidades-estado da Suméria e depois cada império no seu maior tamanho (contornos simplificados).</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "Impérios da Mesopotâmia",
  },
  {
    kicker: '2.5', title: "O código de Hamurabi", sub: "lei escrita",
    body: `
      <p class="lede">Hamurabi mandou gravar cerca de ${M.HAMMURABI.laws} leis em um pilar de pedra, uma <b>estela</b>, e colocá-lo à vista de todos. Ela foi encontrada em ${M.HAMMURABI.found} e hoje está no museu do Louvre, em Paris.</p>
      <p>As leis tratavam de comércio, agricultura, vida familiar, ferimentos e crimes. Duas delas, de uma tradução antiga:</p>
      <blockquote>Lei ${M.LAWS[0].n}: “${M.LAWS[0].text}”<br>Lei ${M.LAWS[2].n}: “${M.LAWS[2].text}”</blockquote>
      <ul class="rules">
        <li>As punições eram muitas vezes duras e correspondiam ao crime: “olho por olho”.</li>
        <li>Mas não eram iguais para todos. Ferir um nobre custava mais do que ferir um plebeu ou uma pessoa escravizada.</li>
        <li>Como as leis estavam escritas e eram públicas, todos podiam conhecer as regras, e esperava-se que os juízes as seguissem. Essa ideia, o governo por leis escritas, ainda importa hoje.</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "As leis na pedra",
  },
  {
    kicker: '2.6', title: "Impérios posteriores e os fenícios", sub: "A Assíria, a Babilônia de novo e o alfabeto",
    body: `
      <p class="lede">Ao longo dos mil anos seguintes, novos impérios dominaram a Mesopotâmia.</p>
      <ul class="rules">
        <li>Os <b>assírios</b>, do norte, construíram um exército temido, com armas de ferro, carros de guerra e máquinas de cerco. A partir de sua capital, Nínive, governaram terras da Mesopotâmia ao Egito, até que seus inimigos destruíram Nínive em ${bce(M.NINEVEH)}.</li>
        <li>A Babilônia ressurgiu. Seu rei <b>Nabucodonosor II</b> (governou ${bce(M.NEBU.from)}–${bce(M.NEBU.to)}) reconstruiu a cidade com a Porta de Ishtar, de azulejos azuis. Em ${bce(M.CYRUS)}, os persas, sob Ciro, o Grande, tomaram a Babilônia.</li>
      </ul>
      <p>Na costa do Mediterrâneo viviam os <b>fenícios</b>, comerciantes do mar de cidades como Tiro e Sidon. ${blue("Seus navios")} levavam mercadorias, e ideias, através do mar. Por volta de ${bce(M.ALPHABET.y)}, usavam um <b>alfabeto</b> de ${M.ALPHABET.letters} letras, cada uma representando um som. Era muito mais fácil de aprender do que as centenas de sinais do cuneiforme. Os gregos o tomaram emprestado e acrescentaram as vogais, e o alfabeto que você está lendo nasceu do deles.</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "A Assíria, a Babilônia e os comerciantes do mar",
  },
];

export const PLATES = {
  land: { text: "O Sudoeste da Ásia, com o mar Mediterrâneo a oeste e o golfo Pérsico a sudeste.", facts: () => [] },
  crescent: { text: "O Crescente Fértil: uma faixa de terra regada por rios e chuva, onde a agricultura começou.", facts: () => [] },
  rivers: { text: "O Tigre e o Eufrates: os dois nascem nas montanhas do que hoje é a Turquia e correm até o golfo Pérsico.", facts: () => [] },
  cities: { text: "Algumas das grandes cidades da Mesopotâmia.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "Cada império no seu maior tamanho, um de cada vez (contornos simplificados).", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `cerca de ${bce(e.from)}–${bce(e.to)}`]]; } },
  phoenicians: { text: "Navios fenícios comerciavam por todo o Mediterrâneo, levando madeira de cedro, tecido tingido de púrpura, vidro e seu alfabeto.", facts: () => [['alphabet', `${M.ALPHABET.letters} letras, por volta de ${bce(M.ALPHABET.y)}`]] },
  river: { text: "O rio sobe a cada primavera com a neve derretida das montanhas do norte.", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "Canais de irrigação: uma comporta deixa a água do rio entrar no canal principal, e canais menores a levam a cada campo.", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "Campos de cevada e trigo, regados pelos canais.", facts: () => [] },
  silt: { text: "Lodo: a lama fina e rica que a cheia deixa para trás. Tornava fértil o solo da Mesopotâmia.", facts: () => [] },
  ziggurat: { text: "O zigurate: um templo em degraus de tijolos de barro no coração da cidade, com um santuário do deus da cidade no topo.", facts: () => [["o zigurate de Ur, base", `cerca de ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "Uma grossa muralha de tijolos de barro mantinha afastados os saqueadores e as cidades-estado rivais.", facts: () => [["A muralha de Uruk", `cerca de ${M.URUK_WALL} km de comprimento`]] },
  homes: { text: "Casas e oficinas de tijolos de barro, amontoadas ao longo de ruas estreitas.", facts: () => [] },
  worshippers: { text: "As pessoas levavam oferendas ao templo, que também guardava grãos e mantinha oficinas.", facts: () => [] },
  classes: { text: "As classes sociais da Suméria, dos poucos no topo aos muitos que cultivavam a terra.", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "Uma tábua de argila: escrita ainda molhada, depois secada ao sol ou cozida para durar.", facts: s => [["cunhas pressionadas", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "Um escriba pressiona a ponta de um junco cortado na argila: cada pressão faz uma cunha.", facts: () => [["primeiro uso", `cerca de ${bce(M.WRITING)}, para registros de mercadorias`]] },
  wheel: { text: `A roda: usada na Mesopotâmia por volta de ${bce(M.WHEEL)}, para cerâmica e carroças.`, facts: () => [] },
  stele: { text: "A estela de Hamurabi: no alto, o rei está diante de Shamash, o deus da justiça; as leis estão gravadas abaixo.", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}, em Susa, no Irã`]] },
  law: { text: "A lei sendo lida.", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
