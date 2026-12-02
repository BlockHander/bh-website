// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "A Guerra Civil", sub: '1861–1865',
    body: `
      <p class="lede">De 1861 a 1865, os americanos lutaram uns contra os outros na guerra mais mortal da história do país.</p>
      <p>O mapa mostra os lados: a <b>União</b> (azul) e a <b>Confederação</b> (vermelho), os onze estados que se separaram. Os marcadores indicam as batalhas e os lugares deste capítulo, azul para as vitórias da União e vermelho para as da Confederação.</p>
      <p>A guerra começou como uma luta para salvar a União. Tornou-se também uma guerra para acabar com a escravidão, e terminou com a União restaurada e quatro milhões de pessoas livres.</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "A União e a Confederação",
  },
  {
    kicker: '9.1', title: "Fort Sumter e os dois lados", sub: "abril de 1861",
    body: `
      <p class="lede">Em ${M.SUMTER}, canhões confederados atiraram contra Fort Sumter, um forte da União no porto de Charleston, na Carolina do Sul. A guerra tinha começado.</p>
      <p>Lincoln chamou voluntários para acabar com a rebelião, e mais quatro estados, Virgínia, Arkansas, Carolina do Norte e Tennessee, entraram na Confederação.</p>
      <p>O Norte tinha mais de quase tudo de que um exército precisa: cerca de ${M.SIDES.unionPop} milhões de pessoas contra cerca de ${M.SIDES.csaPop} milhões no Sul, dos quais cerca de ${M.SIDES.enslaved} milhões eram escravizados e não poderiam lutar. Produzia cerca de ${M.SIDES.unionMfg}% dos produtos industrializados do país e tinha a maior parte das ferrovias.</p>
      <p>O Sul tinha outras vantagens. Só precisava defender a própria terra, não conquistar, e seus soldados lutavam por suas casas. Tinha generais habilidosos, como <b>Robert E. Lee</b>. E esperava que a Grã-Bretanha, que comprava o seu algodão, o ajudasse.</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "Os dois lados, 1861",
  },
  {
    kicker: '9.2', title: "Estratégias e primeiras batalhas", sub: '1861–1862',
    body: `
      <p class="lede">O plano da União era apertar o Sul como uma cobra gigante: o <b>Plano Anaconda</b>.</p>
      <ul class="rules">
        <li>Um <b>bloqueio</b> naval dos portos do Sul, para impedir a saída do algodão e a entrada de armas (os navios azuis).</li>
        <li>O controle do <b>rio Mississippi</b>, para dividir a Confederação em duas (a linha azul).</li>
        <li>A captura de Richmond, na Virgínia, a capital confederada.</li>
      </ul>
      <p>A guerra não foi rápida. Na primeira Batalha de Bull Run (julho de 1861), os soldados da União fugiram de volta para Washington. Em <b>Antietam</b>, em Maryland, em ${M.PLACES[2][1]}, cerca de ${k(M.ANTIETAM.casualties)} homens foram mortos, feridos ou desaparecidos: o dia mais sangrento da história americana. O exército de Lee recuou para a Virgínia, e isso deu a Lincoln a chance que ele esperava.</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "O Plano Anaconda",
  },
  {
    kicker: '9.3', title: "A Proclamação de Emancipação", sub: M.EP.date,
    body: `
      <p class="lede">Depois de Antietam, Lincoln anunciou que, em ${M.EP.date}, libertaria as pessoas escravizadas nos estados ainda em rebelião.</p>
      <p>A Proclamação declarou que</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>Ela valia apenas para os estados confederados (vermelho). Não libertou as pessoas escravizadas nos estados fronteiriços que continuaram leais (escuro), porque Lincoln não podia arriscar perdê-los. No início libertou poucas pessoas, pois a União não controlava o Sul. Mas cada avanço do exército da União passou a trazer liberdade, e a guerra virou uma luta contra a escravidão.</p>
      <p>Ela também permitiu que homens negros entrassem no exército e na marinha da União. Cerca de ${k(M.EP.soldiers)} soldados negros serviram no exército, cerca de ${M.EP.share}% dele, como o 54º de Massachusetts.</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "Onde a Proclamação valeu",
  },
  {
    kicker: '9.4', title: "Gettysburg e Vicksburg", sub: "a virada, julho de 1863",
    body: `
      <p class="lede">Em julho de 1863, a União ganhou duas grandes vitórias, com um dia de diferença.</p>
      <p>Em <b>Gettysburg</b>, na Pensilvânia (${M.PLACES[3][1]}), a invasão do Norte por Lee foi detida; ele nunca mais invadiu. Em <b>Vicksburg</b>, no Mississippi, o longo cerco de Ulysses S. Grant terminou em ${M.PLACES[4][1]}, e a União passou a controlar todo o rio Mississippi. A Confederação foi cortada em duas.</p>
      <p>Em ${M.GA.date}, Lincoln discursou no novo cemitério de Gettysburg. O discurso durou cerca de dois minutos. Começava assim:</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years” são 87 anos: ${1863} − 87 = ${M.scoreYear()}, a Declaração de Independência. Lincoln terminou pedindo que os americanos decidissem</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "Gettysburg e Vicksburg, julho de 1863",
  },
  {
    kicker: '9.5', title: "O fim da guerra", sub: '1864–1865',
    body: `
      <p class="lede">Lincoln nomeou Grant comandante de todos os exércitos da União. Grant combateu Lee na Virgínia sem trégua, enquanto o general William Tecumseh Sherman marchava pela Geórgia.</p>
      <p>Sherman tomou Atlanta em setembro de 1864, ajudando Lincoln a vencer a reeleição em ${M.END.reelected}. Depois seu exército marchou até o mar, em Savannah, destruindo ferrovias, fazendas e suprimentos: a <b>guerra total</b>, voltada contra a capacidade do Sul de lutar, e não só contra os seus exércitos (a linha azul).</p>
      <p>Em ${M.END.appomattox}, Lee se rendeu a Grant em <b>Appomattox Court House</b>, na Virgínia. Cinco dias depois, em ${M.END.shot}, Lincoln levou um tiro de John Wilkes Booth no Teatro Ford; morreu na manhã seguinte.</p>
      <p>A guerra salvou a União e acabou com a escravidão. O custo foi terrível: cerca de ${k(M.END.deaths)} soldados morreram, pela contagem usada por muito tempo, e um estudo de 2011 estimou cerca de ${k(M.END.newer)}. Boa parte do Sul ficou em ruínas.</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "A marcha de Sherman e Appomattox",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "A América do Norte em relevo de papel.", facts: () => [] },
  confederacy: { text: "Os Estados Confederados da América: onze estados que se separaram.", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "Richmond, Virgínia"], ['president', "Jefferson Davis"]] },
  union: { text: "A União: os estados que continuaram leais e os territórios do oeste.", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "Abraham Lincoln"]] },
  border: { text: "Os estados fronteiriços: estados escravistas que ficaram na União. A Proclamação de Emancipação não valia ali.", facts: () => [] },
  blockade: { text: "O Plano Anaconda: bloquear a costa e tomar o Mississippi.", facts: () => [["O Mississippi nas mãos da União", M.PLACES[4][1]]] },
  battles: { text: "Batalhas e lugares da guerra.", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "A marcha de Sherman de Atlanta até o mar e para o norte pelas Carolinas.", facts: () => [['began', "novembro de 1864"]] },
  resources: { text: "População e produtos industrializados de cada lado em 1861.", facts: () => [] },
  unionres: { text: "A União.", facts: () => [['people', `cerca de ${M.SIDES.unionPop} milhões`], ["produtos industrializados", `cerca de ${M.SIDES.unionMfg}%`]] },
  csares: { text: "A Confederação. A parte escura da barra são as pessoas escravizadas.", facts: () => [['people', `cerca de ${M.SIDES.csaPop} milhões`], ['enslaved', `cerca de ${M.SIDES.enslaved} milhões`], ["produtos industrializados", `cerca de ${100 - M.SIDES.unionMfg}%`]] },
};
