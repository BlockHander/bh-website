// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, bce = y => `${-y < 10000 ? -y : k(-y)} BCE`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Os primeiros seres humanos e a revolução agrícola", sub: "dos primeiros povos às primeiras cidades",
    body: `
      <p class="lede">Durante quase toda a história humana, não havia fazendas, cidades nem escrita. As pessoas viviam caçando animais e coletando plantas silvestres, mudando de lugar com as estações.</p>
      <p>Nossa espécie, o <i>Homo sapiens</i>, surgiu na África há cerca de ${k(M.SAPIENS)} anos. Entre cerca de ${k(M.LEAVE[0])} e ${k(M.LEAVE[1])} anos atrás, pequenos grupos começaram a sair da África. Com o tempo, chegaram a todos os continentes, exceto a Antártida.</p>
      <p>Então, há cerca de ${k(-M.FARMS[0].y + 2000)} anos, pessoas em alguns lugares começaram a plantar. A agricultura mudou tudo o que veio depois: permitiu que as pessoas ficassem num só lugar, guardassem comida, construíssem cidades e, por fim, cidades maiores e civilizações.</p>
      <p>A figura mostra a expansão: o <span style="color:var(--blue)">azul</span> é a África, o lar da nossa espécie, e o <span style="color:var(--red)">vermelho</span> marca as terras que as pessoas alcançam conforme os anos passam.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'people', look: { city: 0 }, scene: 'spread',
    fig: "Nossa espécie sai da África",
  },
  {
    kicker: '1.1', title: "Como sabemos sobre o passado", sub: "artefatos, camadas e fontes",
    body: `
      <p class="lede">O tempo antes de as pessoas guardarem registros escritos se chama <b>pré-história</b>. Para conhecê-lo, estudamos o que as pessoas deixaram para trás.</p>
      <ul class="rules">
        <li>Os <b>arqueólogos</b> escavam e estudam <b>artefatos</b>, coisas que as pessoas fizeram, como ferramentas, cerâmica e joias. <b>Fósseis</b> são restos preservados de seres vivos, como ossos.</li>
        <li>O solo se acumula em <b>camadas</b>. Se nada as perturbou, quanto mais funda a camada, mais antiga ela é. A figura escava ${M.LAYERS.length} camadas, de hoje até cerca de ${k(M.LAYERS.at(-1).ya)} anos atrás.</li>
        <li>O <b>carbono-14</b>, presente em coisas que já estiveram vivas, como madeira, osso ou sementes, vai se desintegrando devagar. Metade dele desaparece depois de cerca de ${k(M.C14)} anos, e por isso a quantidade que sobra mostra a idade da coisa.</li>
      </ul>
      <p>Quando as pessoas passaram a escrever, os historiadores também puderam ler <b>fontes primárias</b>: registros feitos na época por quem estava lá, como cartas, leis e inscrições. Uma <b>fonte secundária</b>, como este livro, é escrita depois por alguém que estuda o passado.</p>
      <p>As datas são contadas a partir do início da <b>Era Comum</b>. Os anos antes dela são <b>a.C.</b> (“antes da Era Comum”) e são contados em ordem decrescente até ela: ${bce(-3000)} veio antes de ${bce(-2000)}. Os anos depois dela são <b>d.C.</b></p>`,
    cam: { target: [ST.dig, -2.2, 0], az: 18, el: 16, dist: 30 }, lit: 'newfind', look: { city: 0 }, scene: 'dig',
    fig: "Quanto mais fundo, mais antigo",
  },
  {
    kicker: '1.2', title: "A Idade da Pedra Lascada", sub: "caçadores-coletores",
    body: `
      <p class="lede">A <b>Era Paleolítica</b>, ou Idade da Pedra Lascada, durou até cerca de ${k(M.ICE_END)} anos atrás, quando a última era glacial terminou. Nela, as pessoas eram <b>caçadoras-coletoras</b>.</p>
      <ul class="rules">
        <li>Viviam em pequenos bandos de algumas dezenas de pessoas e se mudavam para seguir os rebanhos e encontrar plantas maduras.</li>
        <li>Faziam ferramentas de pedra, osso e madeira: pontas de lança, raspadores e agulhas para costurar roupas de couro.</li>
        <li>Usavam o <b>fogo</b> para cozinhar, se aquecer e manter os animais longe.</li>
        <li>Tinham <b>linguagem</b>, que permitia planejar caçadas e passar adiante o que sabiam.</li>
        <li>Faziam arte. As pinturas de cavalos, cervos e touros na caverna de Lascaux, na França, têm cerca de ${k(M.LASCAUX)} anos.</li>
      </ul>
      <p>Homens e mulheres muitas vezes faziam trabalhos diferentes, mas todos os membros de um bando tinham de ajudar a conseguir comida. Não havia como guardar muita, por isso havia poucos ricos ou pobres.</p>`,
    cam: { target: camAt('spread', 30, 5), az: 0, el: 64, dist: 44 }, lit: 'home', look: { city: 0 }, scene: 'spread',
    fig: "A África, o lar da nossa espécie",
  },
  {
    kicker: '1.3', title: "Povoando o mundo", sub: "para fora da África",
    body: `
      <p class="lede">Grupos de caçadores-coletores se espalharam da África pelo mundo ao longo de dezenas de milhares de anos. Ninguém partiu para atravessar um continente: a cada geração, o grupo avançava um pouco mais, seguindo os animais e as costas.</p>
      <table class="data">
        <tr><th>região</th><th>pessoas ali por volta de</th></tr>
        ${M.ARRIVE.slice(1).map(([r, y]) => `<tr><td>${r}</td><td>${k(y)} anos atrás</td></tr>`).join('')}
      </table>
      <p>Na era glacial, tanta água ficou presa no gelo que os mares eram mais baixos que hoje. Uma ampla ponte de terra, a <b>Berínguia</b>, ligava a Sibéria ao Alasca, e as pessoas a atravessaram rumo às Américas. Muitos cientistas datam um dos sítios mais antigos de lá, Monte Verde, no Chile, de cerca de ${k(M.ARRIVE.at(-1)[1] - 500)} anos atrás, embora alguns agora defendam que seja muito mais recente.</p>
      <p>As datas da figura são arredondadas, e os cientistas ainda discutem algumas delas conforme novos sítios são encontrados.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'paths', look: { city: 0 }, scene: 'spread',
    fig: "Todos os continentes, exceto a Antártida",
  },
  {
    kicker: '1.4', title: "A revolução agrícola", sub: "a Era Neolítica",
    body: `
      <p class="lede">Quando a era glacial terminou, pessoas em alguns lugares começaram a plantar sementes e criar animais, em vez de apenas coletar e caçar. Essa mudança se chama <b>Revolução Neolítica</b> (Neolítico significa “Idade da Pedra Polida”).</p>
      <p>Ao longo de muitas gerações, os agricultores escolheram as sementes das melhores plantas e criaram os animais mais mansos. Plantas e animais mudaram e passaram a depender das pessoas: foram <b>domesticados</b>. Os cães foram domesticados ainda antes, quando as pessoas ainda caçavam.</p>
      <table class="data">
        <tr><th>onde</th><th>começou por volta de</th><th>o que se plantava e criava</th></tr>
        ${M.FARMS.map(f => `<tr><td>${f.where}</td><td>${bce(f.y)}</td><td>${f.crops}</td></tr>`).join('')}
      </table>
      <p>A agricultura começou primeiro no <b>Crescente Fértil</b>, no sudoeste da Ásia, e foi inventada de novo, separadamente, nos outros lugares. De cada um deles, espalhou-se para os vizinhos.</p>`,
    cam: { target: camAt('farm', 0, 8), az: 0, el: 62, dist: 72 }, lit: 'centers', look: { city: 0 }, scene: 'farm',
    fig: "A agricultura começa, vez após vez",
  },
  {
    kicker: '1.5', title: "Aldeias e excedente", sub: "ficando num só lugar",
    body: `
      <p class="lede">Os agricultores precisavam ficar perto de seus campos, por isso construíram moradias duráveis e se fixaram em <b>aldeias</b>.</p>
      <p>A agricultura podia produzir mais comida do que uma família precisava. A comida extra é um <b>excedente</b>. Na figura, a aldeia colhe ${M.VILLAGE.harvest} cestos de grãos por ano e come ${M.VILLAGE.eat}, então ${M.SURPLUS} são guardados a cada ano (números inventados).</p>
      <ul class="rules">
        <li>O excedente alimentava pessoas que não plantavam, e assim algumas podiam se tornar <b>especialistas</b>: oleiros, fabricantes de ferramentas, tecelões, sacerdotes.</li>
        <li>As aldeias trocavam seu excedente por coisas que lhes faltavam. Çatalhöyük, no que hoje é a Turquia, comerciava o vidro vulcânico afiado chamado obsidiana.</li>
        <li>Com mais comida, a população crescia. Com bens a proteger, as pessoas construíram muralhas: Jericó tinha uma muralha de pedra e uma torre por volta de ${bce(M.JERICHO)}.</li>
      </ul>
      <p>Çatalhöyük, povoada por volta de ${bce(M.CATAL)}, abrigava vários milhares de pessoas. Suas casas de tijolos de barro eram tão juntas que as pessoas andavam sobre os telhados e entravam por escadas, como na figura.</p>`,
    cam: { target: [ST.village - 0.5, 0, 0], az: 0, el: 42, dist: 36 }, lit: 'surplus', look: { city: 0 }, scene: 'village',
    fig: "Uma aldeia agrícola e seu excedente",
  },
  {
    kicker: '1.6', title: "O que faz uma civilização", sub: "da aldeia à cidade",
    body: `
      <p class="lede">Ao longo de milhares de anos, algumas aldeias agrícolas cresceram até virar cidades. Uma <b>civilização</b> é uma sociedade complexa construída em torno de cidades.</p>
      <p>A maioria dos historiadores procura estas características: ${list(M.FEATURES)}.</p>
      <p>Cada uma nasce do excedente. Eram necessários líderes para organizar grandes obras, como muralhas e canais, e para resolver brigas. Os sacerdotes conduziam o culto nos templos. Pessoas com trabalhos diferentes e quantidades diferentes de riqueza formaram <b>classes sociais</b>. Registrar grãos, impostos e comércio levou à <b>escrita</b>, provavelmente primeiro na Suméria, por volta de ${bce(M.WRITING)}.</p>
      <p>A escrita marca o fim da pré-história. As primeiras civilizações surgiram em vales fluviais férteis: o Tigre e o Eufrates, o Nilo, o Indo e o rio Amarelo. Elas são os próximos quatro capítulos.</p>`,
    cam: { target: [ST.village + 2, 0, 0], az: -14, el: 36, dist: 34 }, lit: 'town', look: { city: 1 }, scene: 'village',
    fig: "Uma aldeia vira cidade",
  },
];

export const PLATES = {
  land: { text: "O mundo com as costas de hoje. Na era glacial, os mares eram mais baixos e algumas pontes de terra estavam secas.", facts: () => [] },
  home: { text: "África: onde nossa espécie surgiu. Os fósseis mais antigos de Homo sapiens, de Jebel Irhoud, no Marrocos, têm cerca de 300,000 anos.", facts: () => [["fósseis mais antigos", `há cerca de ${k(M.SAPIENS)} anos`]] },
  people: { text: "As terras que as pessoas já alcançaram até esse momento.", facts: s => [["anos atrás (arredondado)", M.ya500(M.yaOf(s.c))], ["região mais recente alcançada", M.regionNow(s.c)]] },
  paths: { text: "As rotas da expansão, desenhadas de forma simples: ao longo de costas, rios e pontes de terra.", facts: s => [["anos atrás (arredondado)", M.ya500(M.yaOf(s.c))]] },
  layers: { text: "As camadas de solo se acumulam com o tempo. Se não foram perturbadas, a mais funda é a mais antiga.", facts: () => M.LAYERS.map(L => [L.name, L.ya ? `há cerca de ${k(L.ya)} anos` : 'today']) },
  finds: { text: "Artefatos: coisas que as pessoas fizeram e deixaram para trás. Cada um é datado pela camada em que está e, se já foi vivo, pelo carbono-14.", facts: () => M.LAYERS.map(L => [L.name, L.find]) },
  newfind: { text: "O achado que está sendo descoberto agora.", facts: s => { const L = M.LAYERS[M.digLayer(s.c)]; return [['layer', L.name], ['find', L.find], ['age', L.ya ? `cerca de ${k(L.ya)} anos` : 'today']]; } },
  archaeologist: { text: "Um arqueólogo registra exatamente onde cada artefato está antes de retirá-lo: o lugar dele é a evidência.", facts: () => [] },
  farmland: { text: "O mundo, mostrando onde a agricultura começou por conta própria.", facts: () => [] },
  centers: { text: "Os lugares onde a agricultura foi inventada por conta própria e as terras para onde se espalhou.", facts: s => [['year', M.bce(M.farmYear(s.c))], ["lugares com agricultura até agora", `${M.farmsBy(s.c).length}`]] },
  fields: { text: "Campos de grãos, plantados, cultivados e colhidos todos os anos.", facts: s => [['now', M.season(s.c)]] },
  houses: { text: "Casas de tijolos de barro coladas umas nas outras, com entrada por escadas pelo telhado, como em Çatalhöyük.", facts: () => [] },
  surplus: { text: "O excedente: comida além do que a aldeia come, guardada ou trocada.", facts: s => [["de colheita por ano", `${M.VILLAGE.harvest} baskets`], ["comidos por ano", `${M.VILLAGE.eat} baskets`], ["guardados agora", `${Math.floor(M.stored(s.c) + 1e-6)} baskets`]] },
  farmers: { text: "Agricultores: a maior parte das pessoas de uma aldeia agrícola trabalhava nos campos.", facts: () => [] },
  specialists: { text: "Especialistas: pessoas que o excedente podia sustentar, livres para fazer vasos, ferramentas e tecidos, ou para conduzir o culto.", facts: () => [["trabalhos aqui", M.JOBS.join(', ')]] },
  town: { text: "Quando uma aldeia cresce e vira cidade, ela precisa de muralhas, templos e líderes para organizar o trabalho.", facts: () => [] },
};
