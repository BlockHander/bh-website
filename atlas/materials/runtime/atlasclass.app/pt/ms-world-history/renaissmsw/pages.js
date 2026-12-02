// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Renascimento, Reforma e exploração", sub: "c. 1350–1650",
    body: `
      <p class="lede">Depois da Peste Negra, a Europa mudou depressa. Nas cidades ricas da Itália, artistas e estudiosos olharam para a Grécia e a Roma antigas em busca de novas ideias. Esse renascimento do saber e da arte é chamado de <b>Renascimento</b>.</p>
      <p>As novas ideias se espalharam rapidamente depois que um ourives alemão aprendeu a imprimir livros. Bíblias e panfletos impressos ajudaram um monge chamado Martinho Lutero a dividir a Igreja no oeste da Europa, na <b>Reforma</b>. E navegadores europeus, em busca de uma rota marítima até as especiarias da Ásia, cruzaram os oceanos e uniram para sempre as duas metades do mundo.</p>
      <p>A figura mostra as ${red("cidades-estado italianas")} onde o Renascimento começou.</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "A Itália, onde o Renascimento começou",
  },
  {
    kicker: '12.1', title: "As cidades-estado italianas", sub: "comércio, bancos e mecenas",
    body: `
      <p class="lede">A Itália não era um só país, mas muitas <b>cidades-estado</b> independentes. O comércio delas com o Mediterrâneo oriental, impulsionado pelas Cruzadas, fez delas alguns dos lugares mais ricos da Europa.</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>Em Florença, a família <b>Médici</b> enriqueceu com os bancos. A partir de ${M.MEDICI.cosimo}, Cosimo de’ Medici controlou o governo da cidade, e seu neto Lourenço, que morreu em ${M.MEDICI.lorenzoDied}, ficou famoso como <b>mecenas</b>: alguém que paga artistas e estudiosos para trabalhar. Famílias ricas, comerciantes e papas competiam para encher suas cidades de edifícios e obras de arte belas.</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "As cidades-estado da Itália",
  },
  {
    kicker: '12.2', title: "O humanismo e a arte renascentista", sub: "olhando para a Grécia e Roma",
    body: `
      <p class="lede">Os estudiosos do Renascimento estudaram os escritos da Grécia e da Roma antigas. Esse movimento, o <b>humanismo</b>, valorizava as capacidades humanas, o estudo da história, da poesia e da filosofia, e a vida neste mundo, não apenas no outro.</p>
      <ul class="rules">
        <li>Os artistas usavam a <b>perspectiva</b>, fazendo as coisas distantes menores para que uma pintura plana parecesse ter profundidade, e estudavam o corpo humano para desenhá-lo como ele realmente é.</li>
        <li><b>Leonardo da Vinci</b> (${M.ART.leonardo[0]}–${M.ART.leonardo[1]}) pintou a <i>Mona Lisa</i> e <i>A Última Ceia</i> e encheu cadernos de estudos de anatomia e projetos de máquinas.</li>
        <li><b>Michelangelo</b> esculpiu a estátua <i>Davi</i> (${M.ART.david[0]}–${M.ART.david[1]}) e pintou o teto da Capela Sistina, em Roma (${M.ART.sistine[0]}–${M.ART.sistine[1]}).</li>
      </ul>
      <p>O arquiteto <b>Filippo Brunelleschi</b> resolveu um problema que ninguém mais conseguia: como cobrir o enorme vão aberto do cruzeiro da catedral de Florença. De ${M.DOME.from} a ${M.DOME.to}, seus operários construíram uma cúpula, anel por anel, sem uma armação de madeira para sustentá-la, como na figura. Ela ainda é a maior cúpula de tijolos do mundo.</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "A cúpula de Brunelleschi, 1420–1436",
  },
  {
    kicker: '12.3', title: "A prensa de impressão", sub: "livros para muitos",
    body: `
      <p class="lede">Antes da imprensa, todo livro na Europa era copiado à mão, por isso os livros eram raros e caros.</p>
      <p>Em Mogúncia, na Alemanha, por volta de ${M.PRESS.year}, <b>Johannes Gutenberg</b> construiu uma prensa que imprimia com <b>tipos móveis</b>: pequenos blocos de metal, um para cada letra, que podiam ser montados em linhas, entintados, impressos e depois usados de novo. Uma prensa como a da figura podia imprimir centenas de folhas por dia.</p>
      <p>A Bíblia de Gutenberg, terminada por volta de ${M.PRESS.bible}, foi impressa em cerca de ${M.PRESS.copies} exemplares. Em 1500, havia impressores trabalhando em mais de ${M.PRESS.towns} cidades da Europa.</p>
      <ul class="rules">
        <li>Os livros ficaram mais baratos e mais pessoas aprenderam a ler.</li>
        <li>Novas ideias, mapas e descobertas se espalharam mais depressa do que nunca, e os estudiosos podiam conferir o trabalho uns dos outros.</li>
        <li>Mais livros foram impressos nas línguas do dia a dia, e não só em latim.</li>
      </ul>
      <p>(A impressão com blocos de madeira entalhados, e até com tipos móveis, já havia sido inventada muito antes na China e na Coreia.)</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "Tinta, prensa, folha",
  },
  {
    kicker: '12.4', title: "A Reforma", sub: "Lutero, Calvino e a resposta católica",
    body: `
      <p class="lede">Muitos cristãos estavam descontentes com a riqueza dos líderes da Igreja e com a venda de <b>indulgências</b>, pagamentos que, segundo a Igreja, podiam encurtar a punição dos pecados depois da morte.</p>
      <p>Em ${M.THESES}, um monge alemão, <b>Martinho Lutero</b>, escreveu em Wittenberg suas <b>Noventa e Cinco Teses</b> contra essas práticas. Cópias impressas se espalharam pela Alemanha em semanas. Lutero ensinava que as pessoas são salvas pela fé em Deus, e não por boas obras ou pagamentos, e que a Bíblia, e não o papa, era a autoridade final. Ele se recusou a retirar suas palavras em ${M.WORMS} e traduziu a Bíblia para o alemão.</p>
      <ul class="rules">
        <li>Os seguidores de Lutero e de outros que se separaram eram chamados de <b>protestantes</b>. As igrejas ${red("Luterana")} se espalharam pelo norte da Alemanha e pela Escandinávia.</li>
        <li>Em Genebra, <b>João Calvino</b> liderou uma igreja ${blue("Reformada")} rigorosa, que se espalhou pela Suíça, pelos Países Baixos e pela Escócia.</li>
        <li>Na Inglaterra, Henrique VIII rompeu com o papa e se tornou chefe da Igreja da Inglaterra em ${M.SUPREMACY} (cinza).</li>
      </ul>
      <p>A Igreja Católica respondeu com suas próprias reformas, a <b>Contrarreforma</b>. A nova ordem dos jesuítas (${M.JESUITS}) abriu escolas e enviou missionários ao mundo todo, e o <b>Concílio de Trento</b> (${M.TRENT[0]}–${M.TRENT[1]}) acabou com abusos, mas manteve os ensinamentos católicos. O sul da Europa continuou católico, e guerras de religião se seguiram por um século.</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "As igrejas da Europa, por volta de 1600",
  },
  {
    kicker: '12.5', title: "Viagens de exploração", sub: "rotas marítimas ao redor do mundo",
    body: `
      <p class="lede">Especiarias, seda e outras mercadorias da Ásia chegavam à Europa por muitos intermediários, e cada um aumentava o preço. Portugal e Espanha queriam navegar direto até a Ásia.</p>
      <p>Novas ferramentas tornaram possíveis as longas viagens: a <b>caravela</b>, um navio pequeno e rápido que podia navegar contra o vento; a <b>bússola</b> magnética; e o <b>astrolábio</b>, para achar a latitude pelo Sol e pelas estrelas. Os exploradores navegavam por ouro, por glória e para espalhar o cristianismo.</p>
      <table class="data">
        <tr><th>quem</th><th>quando</th><th>a serviço de</th><th>o quê</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>Dos cerca de ${M.MAGELLAN.crew[0]} homens que partiram com Magalhães, apenas ${M.MAGELLAN.crew[1]} voltaram para casa no último navio; o próprio Magalhães foi morto nas Filipinas em ${M.MAGELLAN.killed}. Muito antes, de ${M.ZHENG[0]} a ${M.ZHENG[1]}, o almirante chinês <b>Zheng He</b> havia liderado enormes frotas até a costa leste da África, mas a China depois interrompeu as viagens.</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "Quatro viagens, 1487–1522",
  },
  {
    kicker: '12.6', title: "A Troca Colombiana", sub: "dois mundos unidos",
    body: `
      <p class="lede">Depois de 1492, plantas, animais, pessoas e doenças atravessaram o Atlântico nos dois sentidos. Os historiadores chamam isso de <b>Troca Colombiana</b>.</p>
      <table class="data">
        <tr><th>${red("para as Américas")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("para a Europa, a África e a Ásia")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>A batata e o milho alimentaram populações crescentes na Europa, na África e na Ásia.</li>
        <li>Cavalos e gado mudaram a vida nas planícies das Américas.</li>
        <li>Doenças como a varíola, contra as quais os povos nativos americanos não tinham imunidade, mataram uma enorme parte da população das Américas, em muitos lugares a maior parte dela.</li>
        <li>Os europeus criaram plantações de cana-de-açúcar e forçaram africanos escravizados a trabalhar nelas, dando início ao tráfico atlântico de escravizados em escala gigantesca.</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "Através do Atlântico, nos dois sentidos",
  },
  {
    kicker: '12.7', title: "Uma nova visão do universo", sub: "começa a Revolução Científica",
    body: `
      <p class="lede">Durante séculos, a maioria dos europeus aceitou a antiga visão de que a Terra ficava parada no centro do universo, com o Sol e os planetas girando em torno dela.</p>
      <p>Em ${M.COPERNICUS}, o astrônomo polonês <b>Nicolau Copérnico</b> publicou um livro defendendo que o ${red("Sol")} está no centro e que a ${blue('Earth')} é um dos planetas que giram em torno dele.</p>
      <p>Em ${M.GALILEO.telescope}, o cientista italiano <b>Galileu Galilei</b> construiu um telescópio e o apontou para o céu. Em ${M.GALILEO.moons}, ele viu quatro luas girando em torno de Júpiter: prova de que nem tudo gira em torno da Terra. Como defendeu a visão de Copérnico, a Igreja o levou a julgamento em ${M.GALILEO.trial} e o obrigou a retratar-se.</p>
      <p>Cientistas como Copérnico e Galileu confiavam na observação e no experimento mais do que nas autoridades antigas. Essa abordagem, o <b>método científico</b>, deu início à Revolução Científica e, junto com o Renascimento, a Reforma e as viagens, marca o começo do mundo moderno.</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "O Sol no centro",
  },
];

export const PLATES = {
  euland: { text: "A Europa no Renascimento e na Reforma.", facts: () => [] },
  italy: { text: "As cidades-estado italianas, ricas pelo comércio e pelos bancos.", facts: () => [] },
  cities: { text: "As grandes cidades do Renascimento italiano.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "Igrejas luteranas, espalhando-se a partir de Wittenberg.", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "antes de Lutero"]]; } },
  reformed: { text: "Igrejas reformadas (calvinistas), espalhando-se a partir de Genebra.", facts: () => [["Calvino lidera Genebra", `${M.CALVIN}`]] },
  anglican: { text: "A Igreja da Inglaterra, separada de Roma desde Henrique VIII.", facts: () => [["Ato de Supremacia", `${M.SUPREMACY}`]] },
  reformers: { text: "Wittenberg, Genebra e Trento.", facts: () => [["Noventa e Cinco Teses", `${M.THESES}`], ["Concílio de Trento", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "Mogúncia, onde Gutenberg imprimiu sua Bíblia.", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "A catedral de Florença, cujo grande cruzeiro ficou aberto por décadas.", facts: () => [] },
  dome: { text: "A cúpula de Brunelleschi, construída anel por anel, sem armação de madeira embaixo.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["anéis colocados (modelo)", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "O anel sendo colocado. Depois de fechado, cada anel se sustentava sozinho.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "A lanterna no topo, acrescentada depois que a cúpula ficou pronta.", facts: () => [] },
  frame: { text: "Uma prensa de parafuso de madeira: girar a barra faz o prato descer sobre o papel.", facts: () => [] },
  type: { text: "Tipos móveis: letras de metal montadas em linhas, entintadas, impressas e depois reutilizadas.", facts: () => [] },
  sheets: { text: "Folhas impressas, empilhadas para serem dobradas e encadernadas.", facts: s => [["esta tiragem", `${M.sheetsDone(s.c)} sheets`], ["Bíblias de Gutenberg", `about ${M.PRESS.copies}`]] },
  worldland: { text: "O mundo, como as viagens o ligaram.", facts: () => [] },
  voyages: { text: "A viagem em andamento.", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "As viagens já feitas.", facts: () => [] },
  exchange: { text: "A Troca Colombiana através do Atlântico.", facts: () => [] },
  westward: { text: "Levados para as Américas.", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "Trazidos das Américas.", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "O Sol no centro, como Copérnico propôs.", facts: () => [["O livro de Copérnico", `${M.COPERNICUS}`]] },
  orbits: { text: "As órbitas dos planetas em torno do Sol (sem escala).", facts: () => [] },
  planets: { text: "Os planetas conhecidos antes do telescópio.", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "A Terra: um planeta entre os outros.", facts: () => [] },
  jupiter: { text: "As quatro maiores luas de Júpiter, que Galileu viu.", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
