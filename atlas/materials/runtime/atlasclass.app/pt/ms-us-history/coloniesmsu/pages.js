// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const list = r => M.inRegion(r).map(c => `${c[0]} (${c[2]})`).join(', ');
const ALL = { ne: 1, mid: 1, ches: 1, south: 1 };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "As treze colônias", sub: `${M.COLONIES[0][2]}–${M.COLONIES[12][2]}`,
    body: `
      <p class="lede">Entre ${M.COLONIES[0][2]} e ${M.COLONIES[12][2]}, a Inglaterra fundou treze colônias na costa atlântica da América do Norte.</p>
      <p>Na figura, os anos vão de ${M.FOUND.y0} a ${M.FOUND.y1}. Cada colônia se ergue quando é fundada, e um marcador mostra a sua primeira cidade. As colônias estão desenhadas com as divisas atuais dos estados, por isso o Maine faz parte de Massachusetts e a Virgínia Ocidental faz parte da Virgínia, como era na época.</p>
      <p>A terra não estava vazia. Milhões de indígenas americanos viviam na América do Norte, em centenas de nações, e as colônias cresceram em suas terras, por meio do comércio, de tratados e de guerras.</p>
      <p>Os historiadores agrupam as colônias em regiões. Cada uma tinha sua terra, seu clima, seu povo e seu modo de ganhar a vida:</p>
      <ul class="rules">
        <li><b>Nova Inglaterra:</b> ${list('ne')}.</li>
        <li><b>As Colônias Centrais:</b> ${list('mid')}.</li>
        <li><b>As Colônias do Sul:</b> a Baía de Chesapeake, ${list('ches')}; e mais ao sul, ${list('south')}.</li>
      </ul>`,
    cam: { target: EP(-77.5, 38.5), az: 0, el: 60, dist: 70 }, lit: 'ches', look: ALL, scene: 'map',
    fig: "As treze colônias, fundadas",
  },
  {
    kicker: '1.1', title: "Jamestown e a Baía de Chesapeake", sub: "tabaco, a primeira assembleia e a escravidão",
    body: `
      <p class="lede">A primeira colônia inglesa duradoura foi Jamestown, na Virgínia, fundada em maio de ${M.JAMES.year}.</p>
      <p>Desembarcaram ${M.JAMES.settlers} homens e meninos. Eles tinham vindo procurar ouro e enriquecer, não plantar. Muitos morreram de doença e de fome, e a colônia sobreviveu aos primeiros anos só com alimentos trocados, ou tomados, do povo Powhatan.</p>
      <p>O <b>tabaco</b> a salvou. John Rolfe despachou sua primeira colheita em ${M.JAMES.tobacco}, e o tabaco vendeu bem na Inglaterra. Os fazendeiros queriam mais terra e mais trabalhadores. No início, a maioria dos trabalhadores eram <b>servos contratados</b>, que trabalhavam vários anos para pagar a sua passagem.</p>
      <p>${M.JAMES.burgesses} foi um ponto de virada de duas maneiras:</p>
      <ul class="rules">
        <li>A <b>Casa dos Burgueses</b> se reuniu, a primeira assembleia eleita das colônias inglesas. O autogoverno começou aqui.</li>
        <li>Chegaram à Virgínia inglesa os primeiros africanos de que se tem registro. Nas décadas seguintes, a escravidão virou lei, e os africanos escravizados substituíram os servos como principais trabalhadores das plantações da Baía de Chesapeake.</li>
      </ul>
      <p>Maryland, fundada em ${M.COLONIES[3][2]}, foi um refúgio para os católicos ingleses. Seu Ato de Tolerância de 1649 protegia a prática religiosa de todos os cristãos.</p>`,
    cam: { target: EP(-77.5, 38), az: 0, el: 58, dist: 44 }, lit: 'ches', look: { ches: 1 }, scene: 'map',
    fig: "A Baía de Chesapeake: Virgínia e Maryland",
  },
  {
    kicker: '1.2', title: "Nova Inglaterra", sub: "Peregrinos, puritanos e assembleias de cidade",
    body: `
      <p class="lede">A Nova Inglaterra foi povoada por famílias que vieram por motivos religiosos.</p>
      <p>Os <b>Peregrinos</b> queriam se separar da Igreja da Inglaterra. Em ${M.NE.compact}, ${M.NE.passengers} passageiros navegaram no <i>Mayflower</i>. Antes de desembarcar em Plymouth, ${M.NE.signers} homens assinaram o <b>Pacto do Mayflower</b>, um acordo para fazer leis justas e obedecer a elas. É um dos primeiros exemplos de pessoas que concordam em governar a si mesmas.</p>
      <p>Os <b>puritanos</b> queriam purificar a igreja por dentro. A partir de ${M.NE.bay}, milhares de pessoas se instalaram na Colônia da Baía de Massachusetts. Cada cidade cuidava dos seus assuntos em uma <b>assembleia de cidade</b>, e as cidades construíam escolas para que as crianças pudessem ler a Bíblia. A Faculdade de Harvard abriu em ${M.NE.harvard}.</p>
      <p>Nem todos concordavam com os líderes puritanos. <b>Roger Williams</b> foi banido e fundou Providence, em Rhode Island, em ${M.COLONIES[5][2]}, onde a igreja e o governo ficavam separados. Anne Hutchinson também foi banida.</p>
      <p>O solo era pedregoso e os invernos eram longos, então os habitantes da Nova Inglaterra viviam de pequenas fazendas, pesca, madeira, construção de navios e comércio.</p>`,
    cam: { target: EP(-71.5, 43), az: 0, el: 58, dist: 40 }, lit: 'ne', look: { ne: 1 }, scene: 'map',
    fig: "Nova Inglaterra",
  },
  {
    kicker: '1.3', title: "As Colônias Centrais", sub: "muitos povos, muitas religiões, muito trigo",
    body: `
      <p class="lede">As Colônias Centrais eram as mais variadas das três regiões.</p>
      <p>Os holandeses fundaram a Nova Holanda, no rio Hudson. Quando os ingleses a tomaram, em ${M.MID.taken}, ela se tornou Nova York e Nova Jersey. Os suecos tinham se instalado em Delaware. Alemães, escoceses-irlandeses, holandeses, ingleses e africanos, livres e escravizados, viviam lado a lado.</p>
      <p><b>William Penn</b>, um quacre, recebeu a Pensilvânia em ${M.MID.penn}. Ele a chamou de “experimento sagrado”: colonos de qualquer religião eram bem-vindos, e Penn comprou terras do povo Lenape por tratado. A Filadélfia se tornou a maior cidade das colônias.</p>
      <p>O solo rico e um clima mais ameno fizeram da região o <b>celeiro</b> das colônias. Os agricultores plantavam trigo e milho e enviavam farinha de Nova York e da Filadélfia.</p>
      <table class="data">
        <tr><th>região</th><th>terra e clima</th><th>como as pessoas ganhavam a vida</th></tr>
        <tr><td>Nova Inglaterra</td><td>solo pedregoso, invernos frios</td><td>pequenas fazendas, pesca, navios, comércio</td></tr>
        <tr><td>Central</td><td>solo rico, clima mais ameno</td><td>trigo e outros grãos, comércio</td></tr>
        <tr><td>Sul</td><td>solo rico, verões longos e quentes</td><td>plantações de tabaco, arroz e anil</td></tr>
      </table>`,
    cam: { target: EP(-75.5, 41), az: 0, el: 58, dist: 40 }, lit: 'mid', look: { mid: 1 }, scene: 'map',
    fig: "As Colônias Centrais",
  },
  {
    kicker: '1.4', title: "As Colônias do Sul", sub: "plantações e trabalho escravo",
    body: `
      <p class="lede">No Sul, o clima quente e a longa estação de cultivo fizeram as <b>plantações</b> darem lucro.</p>
      <p>As Carolinas receberam a carta de fundação em ${M.COLONIES[7][2]}. Na Carolina do Sul, os fazendeiros cultivavam <b>arroz</b> e <b>anil</b> (um corante azul) com o trabalho de africanos escravizados, muitos dos quais já sabiam plantar arroz na África Ocidental. No início dos anos 1700, as pessoas escravizadas eram mais numerosas que os colonos livres ali. Em 1739, na Rebelião de Stono, pessoas escravizadas se revoltaram e marcharam para o sul em direção à liberdade na Flórida espanhola, até serem detidas.</p>
      <p>A <b>Geórgia</b>, a última colônia, recebeu a carta de fundação em ${M.COLONIES[12][2]}. James Oglethorpe a planejou como um recomeço para os ingleses pobres e como uma barreira entre a Carolina do Sul e a Flórida espanhola. No início proibiu a escravidão, e depois a permitiu em 1751.</p>
      <p>A escravidão era legal em todas as treze colônias. Mas era a base da economia do Sul, e as pessoas mais ricas da região eram fazendeiros que tinham muitos trabalhadores escravizados.</p>`,
    cam: { target: EP(-80.5, 34), az: 0, el: 58, dist: 46 }, lit: 'south', look: { south: 1 }, scene: 'map',
    fig: "As Carolinas e a Geórgia",
  },
  {
    kicker: '1.5', title: "A Passagem do Meio", sub: "o tráfico atlântico de escravizados",
    body: `
      <p class="lede">Os africanos escravizados eram levados pelo Atlântico na <b>Passagem do Meio</b>, o trecho do meio de um triângulo de comércio.</p>
      <p>De ${M.SLAVE.from} a ${M.SLAVE.to}, cerca de ${M.SLAVE.embarked} milhões de africanos foram forçados a embarcar em navios negreiros. Cerca de ${M.SLAVE.landed} milhões sobreviveram à viagem; cerca de ${M.pctLost()}% morreram no mar, de doença, fome e crueldade nos porões lotados.</p>
      <p>A maioria foi levada para o Caribe e o Brasil. Cerca de ${k(M.SLAVE.mainland)} foram levados diretamente para a América do Norte continental. Ali, a população escravizada cresceu principalmente por nascimentos, e a escravidão passava dos pais para os filhos.</p>
      <p>Os africanos escravizados mantiveram vivas partes de suas culturas: música, comidas, histórias e fé. Eles resistiam trabalhando devagar, fugindo e, às vezes, se rebelando.</p>
      <p>A rota vermelha é a Passagem do Meio, da África Ocidental às Índias Ocidentais.</p>`,
    cam: { target: AP(-38, 26), az: 0, el: 58, dist: 82 }, lit: 'passage', look: {}, scene: 'trade',
    fig: "A Passagem do Meio",
  },
  {
    kicker: '1.6', title: "Comércio e autogoverno", sub: "o mercantilismo e as colônias cuidando dos seus próprios assuntos",
    body: `
      <p class="lede">A Inglaterra acreditava que as colônias existiam para enriquecer o país de origem.</p>
      <p>Essa ideia se chama <b>mercantilismo</b>. As colônias enviavam matérias-primas (tabaco, arroz, peles, madeira) para a Inglaterra e compravam os produtos manufaturados ingleses (tecidos, ferramentas). As <b>Leis de Navegação</b>, a partir de 1651, diziam que muitos produtos coloniais só podiam ser enviados à Inglaterra, em navios ingleses ou coloniais.</p>
      <p>Os comerciantes da Nova Inglaterra também faziam o <b>comércio triangular</b>: rum para a África Ocidental, africanos escravizados para as Índias Ocidentais, e açúcar e melaço de volta para a Nova Inglaterra, para fazer mais rum.</p>
      <p>A Inglaterra ficava longe e muitas vezes não aplicava com rigor as suas leis de comércio. Os historiadores chamam isso de <b>negligência salutar</b>. Enquanto isso, cada colônia elegia uma <b>assembleia</b> que aprovava leis e votava impostos, como faziam a Casa dos Burgueses e as assembleias de cidade da Nova Inglaterra. Só alguns colonos podiam votar, em geral homens brancos que tinham propriedades. Mesmo assim, os colonos se acostumaram a governar a si mesmos, e esse hábito importou quando a Grã-Bretanha tentou apertar o seu controle.</p>`,
    cam: { target: AP(-40, 32), az: 0, el: 58, dist: 86 }, lit: 'england', look: {}, scene: 'trade',
    fig: "As rotas de comércio das colônias",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const reg = r => ({ text: `${M.REGIONS[r][0].toUpperCase()}${M.REGIONS[r].slice(1)}: ${M.inRegion(r).map(c => c[0]).join(', ')}.`, facts: s => M.inRegion(r).map(c => [c[0], M.foundYear(s.c) >= c[2] ? `founded ${c[2]}` : `ainda não (${c[2]})`]) });
export const PLATES = {
  land: { text: "A costa atlântica da América do Norte, em relevo de papel. As colônias estão desenhadas com as divisas atuais dos estados.", facts: s => [['year', `${Math.floor(M.foundYear(s.c))}`], ["colônias fundadas", `${M.foundedBy(M.foundYear(s.c))} de 13`]] },
  ne: reg('ne'), mid: reg('mid'), ches: reg('ches'), south: reg('south'),
  atlantic: { text: "O mundo atlântico: as colônias comerciavam com a Inglaterra, as Índias Ocidentais e a África Ocidental.", facts: () => [] },
  passage: { text: "A Passagem do Meio: africanos escravizados levados da África Ocidental para as Américas.", facts: () => [["forçados a embarcar, 1501–1866", `cerca de ${M.SLAVE.embarked} milhões`], ["sobreviveram à viagem", `cerca de ${M.SLAVE.landed} milhões`], ["para a América do Norte continental", `about ${k(M.SLAVE.mainland)}`]] },
  triangle: { text: "O comércio triangular: rum para a África, pessoas escravizadas para as Índias Ocidentais, melaço para a Nova Inglaterra.", facts: s => [["trecho em andamento", `${M.legOn(s.c)} de 3`]] },
  england: { text: "Mercantilismo: matérias-primas para a Inglaterra, produtos manufaturados de volta para as colônias.", facts: () => [["para a Inglaterra", "tabaco, arroz, peles, madeira"], ["para as colônias", "tecidos, ferramentas, outros produtos"]] },
};
