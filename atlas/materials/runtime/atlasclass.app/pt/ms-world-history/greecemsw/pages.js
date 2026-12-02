// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Antiga Grécia", sub: "cidades-estado, democracia e grandes ideias",
    body: `
      <p class="lede">A Grécia Antiga nunca foi um só país. Eram centenas de pequenas cidades-estado independentes que compartilhavam uma língua, deuses, histórias e os Jogos Olímpicos, e muitas vezes lutavam entre si.</p>
      <p>Entre cerca de 800 e 300 a.C., essas pequenas cidades produziram ideias que o mundo ainda usa: a <b>democracia</b>, a escrita da história, o teatro, a filosofia e novos tipos de ciência, arte e construção.</p>
      <p>A figura mostra o mundo grego em <span style="color:var(--red)">vermelho</span>: a Grécia continental, as ilhas do mar Egeu e a costa da Ásia Menor (a atual Turquia), com navios levando colonos para novas colônias.</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "O mundo grego",
  },
  {
    kicker: '7.1', title: "Montanhas, mar e a pólis", sub: "por que a Grécia era muitas cidades, e não uma só",
    body: `
      <p class="lede">A Grécia é uma terra de montanhas rochosas, rios curtos, pouca terra plana para cultivo e centenas de ilhas. Montanhas e mar isolavam as comunidades umas das outras, e por isso cada uma se tornou sua própria <b>pólis</b>, ou cidade-estado.</p>
      <ul class="rules">
        <li>Uma pólis era uma cidade e as terras de cultivo ao redor, com governo, leis e exército próprios. No centro havia uma colina alta e fortificada, a <b>acrópole</b>, e um mercado e local de reunião, a <b>ágora</b>.</li>
        <li>Como boa terra de cultivo era escassa, os gregos se voltaram para o mar, para pescar e para comerciar azeite, vinho e cerâmica.</li>
        <li>Quando uma pólis ficava superlotada, enviava colonos para fundar <b>colônias</b> em volta do Mediterrâneo e do mar Negro, como Siracusa (por volta de ${yr(M.COLONIES[0].y)}) e Bizâncio (por volta de ${yr(M.COLONIES[3].y)}).</li>
      </ul>
      <p>Outros povos já tinham vivido ali: os <b>minoicos</b>, na ilha de Creta (por volta de ${span(...M.EARLY.minoan)}), e os guerreiros <b>micênicos</b>, no continente (por volta de ${span(...M.EARLY.mycenae)}). Os gregos posteriores contaram histórias dessa época, como a Guerra de Troia na <i>Ilíada</i>, de Homero. Os primeiros Jogos Olímpicos, segundo a tradição, aconteceram em ${yr(M.OLYMPICS)}.</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "Cidades-estado e colônias",
  },
  {
    kicker: '7.2', title: "Atenas", sub: "a primeira democracia",
    body: `
      <p class="lede">As primeiras cidades gregas eram governadas por reis e depois por algumas famílias ricas. Em ${yr(M.ATHENS.cleisthenes)}, um líder de Atenas chamado <b>Clístenes</b> deu o poder aos cidadãos. Foi o começo da <b>democracia</b>, o “governo do povo”.</p>
      <ul class="rules">
        <li>Era uma <b>democracia direta</b>: os cidadãos votavam as leis eles mesmos na <b>Assembleia</b>, que se reunia cerca de ${M.ATHENS.meetings} vezes por ano numa colina chamada Pnyx. Qualquer cidadão podia falar.</li>
        <li>Um <b>Conselho de ${M.ATHENS.council}</b>, escolhido a cada ano por sorteio entre as ${M.ATHENS.tribes} tribos, preparava os assuntos da Assembleia. Júris de centenas de cidadãos decidiam os julgamentos.</li>
        <li>Uma vez por ano, a Assembleia podia <b>ostracizar</b> um líder perigoso, mandando-o embora por dez anos, se pelo menos ${k(M.ATHENS.quorum)} votos fossem dados.</li>
      </ul>
      <p>Mas só eram cidadãos os homens adultos livres cujos pais eram atenienses (depois de ${yr(M.ATHENS.citizenLaw)}, ambos os pais). Mulheres, pessoas escravizadas e estrangeiros que viviam em Atenas, que juntos eram a maior parte da população, não podiam votar. Na figura, os cidadãos em <span style="color:var(--red)">vermelho</span> votam; as pessoas atrás deles não podem.</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "A Assembleia vota",
  },
  {
    kicker: '7.3', title: "Esparta", sub: "uma cidade feita para a guerra",
    body: `
      <p class="lede">Esparta, no sul da Grécia, tornou-se o exército mais forte da Grécia e construiu todo o seu modo de vida em torno dele.</p>
      <ul class="rules">
        <li>Esparta era governada por <b>${M.SPARTA.kings} reis</b>, que lideravam o exército, por um <b>conselho de ${M.SPARTA.elders} anciãos</b> com mais de ${M.SPARTA.elderAge} anos e por <b>${M.SPARTA.ephors} éforos</b> eleitos a cada ano para cuidar dos assuntos do dia a dia. Uma assembleia de homens espartanos aprovava ou rejeitava os planos do conselho.</li>
        <li>Aos ${M.SPARTA.school} anos, os meninos saíam de casa para treinar como soldados. Levavam uma vida dura, com pouca comida, para ficarem fortes e obedientes. Os homens serviam no exército durante a maior parte da vida.</li>
        <li>Esperava-se que as mulheres espartanas fossem saudáveis e fortes. Podiam possuir terras e tinham mais liberdade que as mulheres de Atenas.</li>
        <li>O trabalho era feito pelos <b>hilotas</b>, pessoas escravizadas que cultivavam as terras de Esparta. Eram muito mais numerosos que os espartanos, que temiam uma revolta.</li>
      </ul>
      <p>Atenas valorizava o comércio, a arte e o debate; Esparta valorizava a disciplina, a obediência e a guerra.</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "Reis, anciãos, soldados e hilotas",
  },
  {
    kicker: '7.4', title: "Guerras com a Pérsia e entre si", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede">O <b>Império Persa</b>, o maior império da época, governava as cidades gregas da Ásia Menor. Quando elas se revoltaram com a ajuda de Atenas, a Pérsia invadiu a Grécia.</p>
      <ul class="rules">
        <li><b>Maratona</b>, ${yr(B.marathon.y)}: o exército do rei Dario desembarcou perto de Atenas, e os atenienses, em menor número, o derrotaram. A lenda diz que um corredor levou a notícia a Atenas.</li>
        <li><b>Termópilas</b>, ${yr(B.thermopylae.y)}: Xerxes, filho de Dario, invadiu com um exército enorme. Numa passagem estreita, cerca de 300 espartanos e seus aliados o seguraram por dias, até serem mortos.</li>
        <li><b>Salamina</b>, ${yr(B.salamis.y)}: a marinha ateniense encurralou e afundou boa parte da frota persa. Um ano depois, em Plateias, os gregos venceram em terra, e a Pérsia desistiu.</li>
      </ul>
      <p>Depois, Atenas liderou uma aliança de cidades, a <b>Liga de Delos</b> (${yr(M.WAR.league)}), e ficou rica e poderosa com ela. Esparta e seus aliados temiam Atenas, e em ${yr(M.WAR.pelop[0])} começou a <b>Guerra do Peloponeso</b>. Ela durou até ${yr(M.WAR.pelop[1])}, quando Esparta venceu. A longa guerra deixou as cidades gregas fracas.</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "As Guerras Médicas",
  },
  {
    kicker: '7.5', title: "A era de ouro", sub: "Péricles, o Partenon e os filósofos",
    body: `
      <p class="lede">Nos anos após as Guerras Médicas, sob o líder <b>Péricles</b> (que governou Atenas a partir de cerca de ${span(...M.PARTH.pericles)}), Atenas viveu uma era de ouro.</p>
      <ul class="rules">
        <li>Atenas reconstruiu seus templos. O <b>Partenon</b>, um templo a Atena, foi construído ${span(...M.PARTH.built)}, com ${M.PARTH.cols} colunas em cada extremidade e ${M.PARTH.side} em cada lado, como na figura.</li>
        <li>Escritores inventaram a <b>tragédia</b> e a <b>comédia</b> para o teatro. Heródoto escreveu uma das primeiras histórias, a das Guerras Médicas, e Hipócrates ensinou que as doenças têm causas naturais, e não são maldições.</li>
      </ul>
      <p>Os <b>filósofos</b> gregos, “amantes da sabedoria”, usaram a razão para perguntar como as pessoas deveriam viver:</p>
      <table class="data">
        <tr><th>quem</th><th>viveu</th><th>conhecido por</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Sócrates foi julgado e condenado à morte em ${yr(-399)}. Seu aluno Platão registrou suas ideias, e o aluno de Platão, Aristóteles, ensinou um jovem príncipe da Macedônia: Alexandre.</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "O Partenon se ergue",
  },
  {
    kicker: '7.6', title: "Alexandre, o Grande", sub: "A cultura grega se espalha para o leste",
    body: `
      <p class="lede">Ao norte da Grécia ficava o reino da <b>Macedônia</b>. Seu rei, Filipe II, conquistou as cidades gregas enfraquecidas na batalha de Queroneia, em ${yr(M.ALEX.chaeronea)}.</p>
      <p>Seu filho <b>Alexandre</b> tornou-se rei aos 20 anos e governou ${span(...M.ALEX.reign)}. Em ${yr(M.MARCH[0][3])}, invadiu o Império Persa. Em cerca de dez anos de guerra, conquistou tudo, do Egito até a beira da Índia, e nunca perdeu uma batalha. Seus soldados cansados se recusaram a ir mais longe, e ele morreu na Babilônia em ${yr(M.ALEX.reign[1])}, aos ${M.ALEX.age} anos.</p>
      <p>Seus generais dividiram o império em reinos, mas a cultura grega se espalhou por todos eles. Essa mistura de costumes gregos, persas, egípcios e indianos é chamada de cultura <b>helenística</b>. Sua maior cidade foi <b>Alexandria</b>, no Egito, com uma enorme biblioteca, onde Euclides escreveu sua geometria.</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "A marcha de Alexandre",
  },
];

export const PLATES = {
  sealand: { text: "O Mediterrâneo oriental: montanhas, ilhas e mar.", facts: () => [] },
  greeks: { text: "Terras gregas: o continente, as ilhas do Egeu e a costa da Ásia Menor.", facts: () => [['city-states', "centenas, cada uma independente"]] },
  persia: { text: "O Império Persa, que ia da Ásia Menor e do Egito até a Índia.", facts: () => [["reis que invadiram a Grécia", "Dario I, Xerxes"]] },
  poleis: { text: "Algumas das principais cidades-estado.", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "Colônias gregas: cidades novas fundadas por colonos de cidades mais antigas.", facts: () => M.COLONIES.map(c => [c.name, `de ${c.from}, por volta de ${yr(c.y)}`]) },
  armies: { text: "As invasões persas: Dario por mar em 490 a.C., Xerxes por terra e mar em 480 a.C.", facts: () => [] },
  battles: { text: "As grandes batalhas das Guerras Médicas.", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "Cidadãos: homens adultos livres com pais atenienses. Só eles votavam na Assembleia.", facts: () => [["Reuniões da Assembleia", `cerca de ${M.ATHENS.meetings} por ano`]] },
  speaker: { text: "Qualquer cidadão podia falar à Assembleia da plataforma.", facts: () => [] },
  hands: { text: "A Assembleia votava de mãos erguidas; a maioria decidia.", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "Mulheres, pessoas escravizadas e estrangeiros: a maior parte da população de Atenas, e nenhum deles podia votar.", facts: () => [] },
  kings: { text: "Esparta tinha dois reis ao mesmo tempo, de duas famílias reais. Eles lideravam o exército.", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "O conselho de anciãos propunha leis e julgava crimes graves.", facts: () => [['members', `${M.SPARTA.elders} homens com mais de ${M.SPARTA.elderAge} anos, além dos reis`]] },
  ephors: { text: "Os éforos, eleitos a cada ano, cuidavam dos assuntos do dia a dia e podiam até levar um rei a julgamento.", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "Hoplitas espartanos, soldados a pé que lutavam num bloco cerrado chamado falange.", facts: () => [["o treino começava aos", `${M.SPARTA.school}`]] },
  helots: { text: "Hilotas: agricultores escravizados que produziam a comida de Esparta e eram muito mais numerosos que os espartanos.", facts: () => [] },
  parthenon: { text: "O Partenon, templo de Atena, na Acrópole de Atenas.", facts: s => [['built', span(...M.PARTH.built)], ["colunas erguidas (figura)", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "Uma coluna subindo, feita de tambores de mármore empilhados.", facts: s => [["colunas erguidas", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "O friso, os frontões e o telhado, esculpidos com deuses e heróis sob o escultor Fídias.", facts: () => [] },
  teachers: { text: "Uma cadeia de mestres: cada um ensinou o seguinte.", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "As terras da Grécia à Índia.", facts: () => [] },
  persempire: { text: "O Império Persa antes de Alexandre conquistá-lo.", facts: () => [] },
  empire: { text: "O império de Alexandre, crescendo conforme ele marchava.", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "A marcha de Alexandre, da Macedônia à Índia e de volta à Babilônia.", facts: () => [['reign', span(...M.ALEX.reign)], ["morreu aos", `${M.ALEX.age}`]] },
  alexcities: { text: "Cidades no caminho. Alexandre fundou muitas cidades chamadas Alexandria.", facts: () => [] },
};
