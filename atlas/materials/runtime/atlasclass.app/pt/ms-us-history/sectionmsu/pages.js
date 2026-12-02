// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Sectarismo regional e escravidão", sub: '1820–1861',
    body: `
      <p class="lede">Por volta de 1820, o Norte e o Sul estavam se afastando. <b>Regionalismo</b> (sectionalism) significa ser leal à própria região mais do que à nação como um todo.</p>
      <p>A diferença mais profunda era a escravidão. Cada novo estado levantava a mesma pergunta: seria livre ou escravista? A figura é uma balança: um bloco azul entra no prato esquerdo para cada estado livre, e um bloco vermelho no prato direito para cada estado escravista. No Senado, onde cada estado tem dois votos, manter o equilíbrio significava que nenhum dos lados podia vencer o outro na votação.</p>
      <p>Este capítulo acompanha os compromissos que mantiveram o equilíbrio por quarenta anos e por que eles acabaram fracassando.</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: "Estados livres e estados escravistas, 1789–1861",
  },
  {
    kicker: '8.1', title: "Duas economias", sub: "fábricas no Norte, algodão no Sul",
    body: `
      <p class="lede">O Norte e o Sul ganhavam a vida de maneiras diferentes, e isso moldou o que cada um queria do governo.</p>
      <table class="data"><tr><th></th><th>Norte</th><th>Sul</th></tr>
        ${row('work', "fazendas, fábricas, lojas, comércio", "fazendas e plantações")}
        ${row('labor', "trabalhadores livres, muitos deles imigrantes", "quase 4 milhões de pessoas escravizadas em 1860")}
        ${row("cidades e ferrovias", 'many', 'few')}
        ${row("o que queriam do Congresso", "tarifas para proteger suas fábricas", "tarifas baixas; proteção para a escravidão")}</table>
      <p>Em ${M.GIN}, a <b>máquina de descaroçar algodão</b> (cotton gin) de Eli Whitney tornou rápido separar as sementes do algodão. Plantar algodão se tornou muito lucrativo, e os fazendeiros se mudaram para o oeste, para o Alabama, o Mississippi, a Louisiana e o Texas. Em vez de acabar, a escravidão cresceu. As barras mostram a população escravizada em cada recenseamento: de cerca de ${M.ENSLAVED[0][1]} milhão em ${M.ENSLAVED[0][0]} para cerca de ${M.ENSLAVED.at(-1)[1]} milhões em ${M.ENSLAVED.at(-1)[0]}, mais de ${Math.floor(M.growth())} vezes mais. Centenas de milhares de pessoas foram vendidas e separadas de suas famílias para as novas terras de algodão.</p>
      <p>As pessoas escravizadas resistiam: fugiam, diminuíam o ritmo do trabalho, mantinham vivas suas famílias e sua fé e, às vezes, se rebelavam, como Nat Turner na Virgínia em 1831.</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: "Pessoas escravizadas, por recenseamento",
  },
  {
    kicker: '8.2', title: "O Compromisso do Missouri", sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">Em 1819, havia ${M.MISSOURI.before} estados livres e ${M.MISSOURI.before} estados escravistas. O Missouri pediu para entrar como estado escravista, o que quebraria o equilíbrio.</p>
      <p>Henry Clay, do Kentucky, ajudou a arranjar o <b>Compromisso do Missouri</b> (${M.MISSOURI.year}):</p>
      <ul class="rules">
        <li>O Missouri entrou como estado escravista.</li>
        <li>O Maine, separado de Massachusetts, entrou como estado livre, mantendo o equilíbrio: ${M.MISSOURI.before + 1} e ${M.MISSOURI.before + 1}.</li>
        <li>No resto da Compra da Louisiana, a escravidão foi proibida ao norte da latitude 36°30′.</li>
      </ul>
      <p>O já idoso Thomas Jefferson chamou a crise de “a fire bell in the night” (um sino de incêndio na noite): temia que ela avisasse de uma divisão mais profunda por vir.</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: "O equilíbrio em 1820",
  },
  {
    kicker: '8.3', title: "O Compromisso de 1850", sub: "A Califórnia e a Lei do Escravo Fugitivo",
    body: `
      <p class="lede">As terras ganhas do México reabriram a questão. Em 1850, a Califórnia pediu para entrar como estado livre, o que daria ${M.countBy(1850, 'F')} estados livres contra ${M.countBy(1850, 'S')} escravistas.</p>
      <p>Clay, já idoso, propôs mais um acordo, o <b>Compromisso de 1850</b>:</p>
      <table class="data"><tr><th>para o Norte</th><th>para o Sul</th></tr>
        ${row("A Califórnia entra como estado livre", "uma rígida <b>Lei do Escravo Fugitivo</b>")}
        ${row("o comércio de escravizados termina em Washington, D.C.", "os territórios do Novo México e de Utah decidem sobre a escravidão por conta própria (<b>soberania popular</b>)")}</table>
      <p>A Lei do Escravo Fugitivo exigia que os habitantes do Norte ajudassem a capturar pessoas que tinham escapado da escravidão e negava ao acusado um julgamento por júri. Ela irritou muitos nortistas que nunca tinham se importado muito com a escravidão. Em ${M.C1850.tom}, o romance <i>Uncle Tom’s Cabin</i> (A Cabana do Pai Tomás), de Harriet Beecher Stowe, mostrou a crueldade da escravidão a centenas de milhares de leitores.</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: "A balança pende",
  },
  {
    kicker: '8.4', title: "Kansas Sangrento e Dred Scott", sub: '1854–1859',
    body: `
      <p class="lede">Na década de 1850, o compromisso desmoronou.</p>
      <p><b>A Lei Kansas-Nebraska</b> (${M.KN}) deixou os colonos do Kansas e do Nebraska votarem sobre a escravidão, revogando a linha do Compromisso do Missouri. Colonos a favor e contra a escravidão correram para o Kansas e lutaram: o “Kansas Sangrento” (Bleeding Kansas). Os nortistas contrários à expansão da escravidão formaram o <b>Partido Republicano</b>.</p>
      <p><b>Dred Scott</b>, um homem escravizado, processou para obter sua liberdade porque tinha vivido em território livre. Em ${M.DRED.date}, a Suprema Corte decidiu ${M.DRED.vote} contra ele: os negros americanos não podiam ser cidadãos, e o Congresso não podia proibir a escravidão nos territórios.</p>
      <p>Em ${M.DEBATES}, Abraham Lincoln, candidato ao Senado por Illinois, alertou: “${M.HOUSE_DIVIDED}” Ele perdeu para Stephen Douglas, mas os debates o tornaram famoso. Em ${M.BROWN}, o abolicionista <b>John Brown</b> invadiu o arsenal federal de Harpers Ferry, na Virgínia, esperando iniciar uma revolta de pessoas escravizadas. Ele foi enforcado; muitos nortistas o chamaram de mártir, e os sulistas ficaram horrorizados.</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: "Estados livres e escravistas, e o Kansas",
  },
  {
    kicker: '8.5', title: "A eleição de Lincoln e a secessão", sub: '1860–1861',
    body: `
      <p class="lede">Em ${M.ELECTION}, Abraham Lincoln, um republicano, foi eleito presidente. Ele venceu sem um único voto eleitoral do Sul.</p>
      <p>Lincoln prometeu não acabar com a escravidão onde ela existia, mas impedir que se espalhasse. Muitos sulistas brancos acreditavam que a escravidão, e o seu modo de vida, não poderia sobreviver. Em ${M.SECEDE[0][1]}, a Carolina do Sul <b>se separou</b> (seceded), declarando que tinha deixado a União. Em ${M.SECEDE[6][1]}, ${M.seceded(M.SECEDE[6][2])} estados já tinham se separado. Eles formaram os <b>Estados Confederados da América</b>, com Jefferson Davis como presidente.</p>
      <p>Lincoln disse que a secessão era ilegal: a União não podia ser rompida. Mais quatro estados saíram na primavera de 1861, depois do início da guerra. Quatro estados escravistas da fronteira, ${M.BORDER.join(', ')}, ficaram na União. Veja os estados separatistas subirem, na ordem em que saíram.</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: "A secessão, de dezembro de 1860 a junho de 1861",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: "Uma balança de estados livres e escravistas. No Senado, cada estado tinha dois votos.", facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: "Estados livres, onde a escravidão era proibida ou estava sendo encerrada.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ["em 1861", `${M.countBy(1862, 'F')}`]] },
  slave: { text: "Estados escravistas, onde a escravidão era legal.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ["em 1861", `${M.countBy(1862, 'S')}`]] },
  census: { text: "Pessoas escravizadas nos Estados Unidos, recenseamento por recenseamento (milhões, arredondado).", facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: "A máquina de descaroçar algodão de Eli Whitney (1793) tornou o algodão, e a escravidão, muito mais lucrativos.", facts: () => [] },
  land: { text: "A América do Norte em relevo de papel.", facts: () => [] },
  freestates: { text: "Os estados livres em 1861.", facts: () => [] },
  slavestates: { text: "Estados escravistas que ficaram na União: os estados da fronteira.", facts: () => [["estados fronteiriços", M.BORDER.join(', ')]] },
  kansas: { text: "O Kansas, onde colonos antiescravistas e escravistas lutaram. Entrou como estado livre em janeiro de 1861.", facts: () => [["aberto por", `a Lei Kansas-Nebraska, ${M.KN}`]] },
  confederacy: { text: "Os onze estados que se separaram e formaram a Confederação.", facts: s => [["separados até agora", `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `Carolina do Sul, ${M.SECEDE[0][1]}`]] },
  line: { text: "A linha do Compromisso do Missouri, 36°30′ norte, na Compra da Louisiana.", facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
