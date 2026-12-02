// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Europa e Japão medievais", sub: "c. 500–1350 CE",
    body: `
      <p class="lede">Depois que o Império Romano do Ocidente caiu, em 476, a Europa se dividiu em muitos reinos pequenos. Os mil anos seguintes são chamados de <b>Idade Média</b>, ou período medieval: o tempo entre a Roma antiga e o mundo moderno.</p>
      <p>Sem um governo central forte, os europeus construíram uma nova ordem baseada em terra e lealdade, chamada <b>feudalismo</b>, e a Igreja cristã tornou-se a única instituição presente em todo lugar. Do outro lado da Eurásia, o Japão tomou ideias emprestadas da China e da Coreia e depois construiu sua própria sociedade de imperadores, xoguns e samurais, muito parecida com a dos senhores e cavaleiros da Europa.</p>
      <p>A figura mostra a Europa quando o rei franco <b>Carlos Magno</b> constrói um império em ${red('red')} a partir de sua capital, Aachen, e depois que ele se divide após a sua morte.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "O império de Carlos Magno",
  },
  {
    kicker: '11.1', title: "A Europa depois de Roma", sub: "O império de Carlos Magno",
    body: `
      <p class="lede">Povos germânicos fundaram reinos nas antigas terras romanas. Os mais fortes foram os <b>francos</b>, no que hoje é a França e a Alemanha.</p>
      <p><b>Carlos Magno</b> tornou-se rei dos francos em ${M.CHARLES.king}. Ele conquistou grande parte da Europa ocidental e espalhou o cristianismo por onde passou. No dia de Natal de ${M.CHARLES.crowned}, o papa Leão III o coroou imperador em Roma: pela primeira vez desde a queda de Roma, a Europa ocidental tinha um imperador, e um papa o havia coroado.</p>
      <ul class="rules">
        <li>Ele enviava funcionários para vigiar os nobres que governavam suas terras em seu nome.</li>
        <li>Ele fundou escolas e mandou monges copiarem livros antigos, e assim muito do saber antigo sobreviveu.</li>
      </ul>
      <p>Depois que ele morreu, em ${M.CHARLES.died}, seu império não durou. Pelo Tratado de Verdun, em ${M.CHARLES.verdun}, seus três netos o dividiram: ${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}. A Frância Ocidental e a Frância Oriental se tornaram, com o tempo, a França e a Alemanha. Enquanto isso, invasores vikings da Escandinávia atacavam costas e rios, e as pessoas passaram a buscar proteção com os senhores locais.</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "Verdun divide o império",
  },
  {
    kicker: '11.2', title: "Feudalismo", sub: "terra em troca de lealdade",
    body: `
      <p class="lede">O <b>feudalismo</b> era um sistema de troca: terra em troca de lealdade e serviço militar.</p>
      <table class="data">
        <tr><th>posição</th><th>papel</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>Quem concedia terra era o <b>senhor</b>; quem a recebia era seu <b>vassalo</b>, e a terra era um <b>feudo</b>. O vassalo jurava lealdade e prometia lutar pelo seu senhor. Na figura, ${red('fiefs')} descem pela pirâmide e ${blue('service')} sobe de volta.</p>
      <p>Os cavaleiros treinavam desde meninos para lutar a cavalo e deviam seguir um código de honra chamado <b>cavalaria</b>: ser corajosos e leais e proteger a Igreja e os mais fracos.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: "Feudos descem, serviço sobe",
  },
  {
    kicker: '11.3', title: "O senhorio e a Igreja", sub: "a vida cotidiana na Idade Média",
    body: `
      <p class="lede">A maioria das pessoas na Europa medieval eram camponeses que viviam em um <b>senhorio</b>: a propriedade de um senhor, com sua casa, uma aldeia, campos, um moinho e uma igreja.</p>
      <ul class="rules">
        <li>Muitos camponeses eram <b>servos</b>. Não eram escravos, mas não podiam deixar o senhorio sem a permissão do senhor, e trabalhavam nos campos dele além dos seus.</li>
        <li>No <b>sistema de três campos</b>, um campo era semeado no outono, outro na primavera, e um era deixado em pousio para descansar. Os campos se revezavam a cada ano, como na figura, e assim o solo continuava fértil.</li>
        <li>O senhorio produzia quase tudo de que precisava. Havia pouco comércio e pouco dinheiro.</li>
      </ul>
      <p>A <b>Igreja Católica Romana</b> estava no centro da vida. O papa, em Roma, a chefiava, e os padres batizavam, casavam e enterravam as pessoas. Todos deviam à Igreja o <b>dízimo</b>, um décimo (${pct(M.TITHE)}) do que produziam. Monges e monjas, nos mosteiros, rezavam, cuidavam dos doentes e copiavam livros à mão.</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: "Um senhorio e seus três campos",
  },
  {
    kicker: '11.4', title: "As Cruzadas", sub: "guerra pela Terra Santa",
    body: `
      <p class="lede">Jerusalém é uma cidade sagrada para judeus, cristãos e muçulmanos. Nos anos 1000, os turcos seljúcidas, que eram muçulmanos, tomaram grande parte do Sudoeste da Ásia e ameaçaram o Império Bizantino.</p>
      <p>O imperador bizantino pediu ajuda ao papa. Em ${M.CRUSADE.called}, em Clermont, na França, o papa Urbano II convocou os cristãos a reconquistar a Terra Santa. Milhares atenderam. Essa <b>Primeira Cruzada</b> marchou até Constantinopla, passou pela Anatólia e por Antioquia e tomou Jerusalém em ${M.CRUSADE.jerusalem}, matando muitos de seus habitantes.</p>
      <p>Os cruzados fundaram pequenos ${red("Estados cruzados")} ao longo da costa. As cruzadas seguintes quase todas fracassaram: o líder muçulmano Saladino retomou Jerusalém em ${M.CRUSADE.saladin}.</p>
      <p>As Cruzadas deixaram uma desconfiança duradoura entre cristãos e muçulmanos e ataques a comunidades judaicas na Europa. Também aumentaram o comércio: os europeus voltavam querendo especiarias, açúcar e seda do Oriente, e as cidades portuárias italianas enriqueceram transportando essas mercadorias.</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: "De Clermont a Jerusalém, 1095–1099",
  },
  {
    kicker: '11.5', title: "A Magna Carta e a Peste Negra", sub: "limites aos reis; uma peste que mudou a Europa",
    body: `
      <p class="lede">Em ${M.MAGNA}, os nobres ingleses forçaram o rei João a aceitar a <b>Magna Carta</b> (“Grande Carta”). Ela dizia que o rei também tinha de obedecer à lei: ele não podia tomar propriedades nem criar certos impostos sem o consentimento do conselho, e homens livres não podiam ser presos sem um julgamento legal.</p>
      <p>Mais tarde, nos anos 1200, os reis ingleses começaram a convocar nobres e líderes das cidades para reuniões que se tornaram o <b>Parlamento</b>. Foram os primeiros passos rumo a um governo limitado.</p>
      <p>Então veio o desastre. A <b>Peste Negra</b>, uma praga transmitida por pulgas de ratos e de pessoa para pessoa, chegou à Sicília em 1347, em navios vindos do mar Negro. Em 1351, já havia atravessado a Europa, como na figura, matando talvez de um terço à metade de todos os europeus.</p>
      <p>Com tantos mortos, faltavam trabalhadores. Os camponeses sobreviventes podiam exigir salários melhores ou ir para as cidades, e a servidão enfraqueceu. Muitas pessoas perderam a fé numa Igreja que não conseguia deter a peste.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: "A Peste Negra, 1347–1351",
  },
  {
    kicker: '11.6', title: "O Japão antigo", sub: "ilhas que tomaram emprestado e adaptaram",
    body: `
      <p class="lede">O Japão é um arquipélago na costa da Coreia e da China. Cerca de ${pct(M.JAPAN.mountains)} dele são montanhas, por isso as pessoas viviam em planícies estreitas e ao longo das costas, e o mar tanto as protegia quanto as alimentava.</p>
      <ul class="rules">
        <li>A religião mais antiga do Japão, o <b>xintoísmo</b>, honra os <b>kami</b>, espíritos da natureza, como montanhas, árvores e rios, e dos antepassados.</li>
        <li>Em meados dos anos 500, o <b>budismo</b> chegou da Coreia. Muitos japoneses o praticavam junto com o xintoísmo.</li>
        <li>O <b>príncipe Shotoku</b> (${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]}) enviou estudiosos à China. Segundo a tradição, ele escreveu a Constituição de Dezessete Artigos em ${M.JAPAN.constitution}, regras para os funcionários baseadas em ideias budistas e confucionistas.</li>
        <li>O Japão adotou a escrita chinesa e construiu suas capitais segundo o plano das capitais da China.</li>
      </ul>
      <p>A partir de ${M.JAPAN.heian}, no <b>período Heian</b>, a corte do imperador em Heian-kyo (hoje Quioto) valorizava a poesia, as roupas finas e os bons modos. Uma dama da corte, <b>Murasaki Shikibu</b>, escreveu <i>O Conto de Genji</i> no início dos anos 1000, muitas vezes chamado de o primeiro romance do mundo.</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: "O Japão e o caminho vindo da Coreia",
  },
  {
    kicker: '11.7', title: "Xoguns e samurais", sub: "o Japão feudal e como ele se compara",
    body: `
      <p class="lede">Enquanto a corte apreciava sua poesia, nobres do campo formavam exércitos particulares. Em ${M.JAPAN.kamakura}, depois de uma guerra civil, <b>Minamoto Yoritomo</b> estabeleceu um governo militar em Kamakura. Em ${M.JAPAN.shogun}, o imperador o nomeou <b>xogum</b>, o general supremo. O imperador continuou reinando, mas, durante a maior parte dos sete séculos seguintes, quem governou foram os xoguns.</p>
      <p>Os guerreiros do Japão eram os <b>samurais</b>. Serviam a um senhor e viviam por um código chamado mais tarde de <b>bushido</b>, “o caminho do guerreiro”: lealdade ao senhor, coragem e honra acima da vida. Em ${M.JAPAN.mongols[0]} e ${M.JAPAN.mongols[1]}, samurais e grandes tempestades repeliram invasões mongóis.</p>
      <table class="data">
        <tr><th>Europa</th><th>Japão</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>Os dois sistemas trocavam terra por lealdade e serviço, e os dois tinham uma classe guerreira com um código de honra. Mas o imperador do Japão era visto como sagrado mesmo sem poder, e o budismo e o xintoísmo japoneses não tinham um único líder como o papa.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: "O Japão feudal",
  },
];

export const PLATES = {
  euland: { text: "A Europa, da Irlanda às planícies russas.", facts: () => [] },
  empire: { text: "O império de Carlos Magno, espalhando-se a partir de sua capital, Aachen.", facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : "os francos antes de Carlos Magno"]]; } },
  verdun: { text: "O Tratado de Verdun dividiu o império entre os três netos de Carlos Magno.", facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: "A Peste Negra, chegando a cada lugar por vez. As datas são esquemáticas.", facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', "talvez de um terço à metade da Europa"]] },
  magna: { text: "A Inglaterra, onde o rei João aceitou a Magna Carta em Runnymede.", facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: "No topo: o rei na Europa; no Japão, o imperador reinava e o xogum governava.", facts: () => [["Europa", M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: "Senhores na Europa, daimiôs no Japão: os grandes proprietários de terras.", facts: () => [["Europa", M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: "Cavaleiros na Europa, samurais no Japão: guerreiros que juravam servir a um senhor.", facts: () => [["Europa", M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: "A maioria das pessoas: os camponeses que cultivavam a terra.", facts: () => [["Europa", M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: "Feudos: terra concedida por um senhor a um vassalo.", facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: "O que os vassalos deviam em troca: lealdade, soldados, trabalho e colheitas.", facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: "Os três campos: colheita de outono, colheita de primavera e pousio, girando a cada ano.", facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: "A casa senhorial, o lar do senhor.", facts: () => [] },
  village: { text: "As cabanas dos servos.", facts: () => [] },
  church: { text: "A igreja paroquial, à qual toda família devia o dízimo.", facts: () => [['tithe', `um décimo (${pct(M.TITHE)}) da colheita`]] },
  mill: { text: "O moinho do senhor. Os servos pagavam a ele, em grãos, para moer seus grãos.", facts: () => [] },
  serfs: { text: "Servos: presos ao senhorio, trabalhavam nos campos do senhor e nos seus.", facts: () => [] },
  cruland: { text: "A Europa e o Sudoeste da Ásia, da França à Terra Santa.", facts: () => [] },
  crusade: { text: "O caminho da Primeira Cruzada.", facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: "Os Estados cruzados ao longo da costa leste do Mediterrâneo.", facts: () => [["Jerusalém tomada", `${M.CRUSADE.jerusalem}`], ["retomada por Saladino", `${M.CRUSADE.saladin}`]] },
  byzantium: { text: "O Império Bizantino, o Império Romano do Oriente, governado a partir de Constantinopla.", facts: () => [] },
  crucities: { text: "Os lugares no caminho dos cruzados.", facts: () => [] },
  jpland: { text: "O Japão, a Coreia e a borda da China.", facts: () => [] },
  japan: { text: "O Japão: quatro ilhas principais e milhares de ilhas pequenas.", facts: () => [['mountains', `cerca de ${pct(M.JAPAN.mountains)} das terras`]] },
  korea: { text: "A Coreia, a ponte entre a China e o Japão.", facts: () => [] },
  buddhism: { text: "A travessia do budismo vinda do reino coreano de Baekje.", facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: "As capitais do Japão: Nara, depois Heian-kyo (Quioto), depois Kamakura, dos xoguns.", facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};
