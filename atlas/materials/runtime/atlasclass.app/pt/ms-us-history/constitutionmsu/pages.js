// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "A Constituição", sub: '1781–1790',
    body: `
      <p class="lede">A Constituição, escrita em 1787, ainda governa os Estados Unidos. É a constituição nacional escrita mais antiga em uso hoje.</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>Suas primeiras palavras, “We the People” (“Nós, o Povo”), dizem de onde vem o poder do governo. O resto divide esse poder: entre três poderes, que se controlam uns aos outros (os salões e a seta vermelha), e entre o governo nacional e os estados.</p>
      <p>Este capítulo começa com o plano de governo que veio antes dela, e com o motivo de ele ter fracassado.</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Três poderes e os controles entre eles",
  },
  {
    kicker: '4.1', title: "Os Artigos da Confederação", sub: "um governo nacional fraco, 1781–1789",
    body: `
      <p class="lede">O primeiro governo nacional foi criado pelos <b>Artigos da Confederação</b>, em vigor a partir de ${M.ART.inForce}.</p>
      <p>Os americanos tinham acabado de lutar contra um governo central forte, então fizeram o novo governo fraco de propósito. Havia uma só casa do Congresso, e cada estado tinha <b>um voto</b>, qualquer que fosse o seu tamanho. Não havia presidente para executar as leis nem tribunais nacionais.</p>
      <p>A figura mostra dois votos. Uma lei importante precisava de ${M.ART.pass} dos ${M.ART.states} estados, então poucos estados podiam bloqueá-la. Mudar os Artigos exigia todos os ${M.ART.amend}: quando Rhode Island disse não a um imposto nacional sobre importações, a mudança fracassou.</p>
      <table class="data"><tr><th>sob os Artigos, o Congresso não podia</th><th>por isso</th></tr>
        ${row("cobrar impostos", "só podia pedir dinheiro aos estados, e eles muitas vezes pagavam pouco")}
        ${row("controlar o comércio entre os estados", "os estados taxavam os produtos uns dos outros")}
        ${row("obrigar os estados a obedecer às suas leis", "suas leis eram muitas vezes ignoradas")}</table>
      <p>Os Artigos fizeram bem uma coisa grande: a <b>Portaria do Noroeste</b> (${M.ART.nwo}) criou um caminho para os territórios do oeste se tornarem estados iguais, e proibiu a escravidão ali.</p>
      <p>Em ${M.ART.shays}, agricultores de Massachusetts, muito endividados, fecharam os tribunais para impedir que tomassem suas fazendas: a <b>Rebelião de Shays</b>. O Congresso não tinha exército para ajudar. Líderes como George Washington e James Madison concluíram que o governo nacional precisava ser mais forte.</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "Treze estados, um voto cada",
  },
  {
    kicker: '4.2', title: "A Convenção Constitucional", sub: "o Grande Compromisso, 1787",
    body: `
      <p class="lede">A partir de ${M.CONV.opened}, ${M.CONV.delegates} delegados se reuniram na Filadélfia. Eles tinham sido enviados para consertar os Artigos. Em vez disso, escreveram uma nova constituição.</p>
      <p>George Washington presidiu. James Madison, da Virgínia, planejou tanto dela que é chamado de “Pai da Constituição”. A pergunta mais difícil era como os estados seriam representados no Congresso:</p>
      <ul class="rules">
        <li>O <b>Plano da Virgínia</b>: duas casas, ambas baseadas na população. Os estados grandes gostaram.</li>
        <li>O <b>Plano de Nova Jersey</b>: uma casa, um voto por estado, como nos Artigos. Os estados pequenos gostaram.</li>
        <li>O <b>Grande Compromisso</b> (ou Compromisso de Connecticut): duas casas. Na <b>Câmara dos Representantes</b>, as cadeiras dependem da população. No <b>Senado</b>, cada estado tem dois senadores.</li>
      </ul>
      <p>A figura mostra cada plano em sequência, usando as cadeiras da Câmara que a Constituição deu a cada estado até o primeiro censo: ${M.HOUSE} na Câmara e ${M.SENATE} no Senado. A Virgínia tinha ${M.STATES[9][2]} representantes; Delaware tinha ${M.STATES[7][2]}. No Senado, cada um tinha 2.</p>
      <p>Em ${M.CONV.signed}, ${M.CONV.signers} delegados assinaram a Constituição.</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "O Congresso sob três planos",
  },
  {
    kicker: '4.3', title: "Compromissos sobre a escravidão", sub: "três quintos, o tráfico de escravos e os fugitivos",
    body: `
      <p class="lede">Os delegados também negociaram sobre a escravidão. A palavra “escravidão” não aparece na Constituição original, mas ela moldou três de suas regras.</p>
      <ul class="rules">
        <li><b>O Compromisso dos Três Quintos.</b> Os estados do Sul queriam que as pessoas escravizadas fossem contadas na divisão das cadeiras da Câmara, para ganhar mais cadeiras; os estados do Norte não queriam. Concordaram em contar ${M.FIFTHS.counted} de cada ${M.FIFTHS.of} pessoas escravizadas. As pessoas escravizadas não votavam, mas a contagem dava aos estados escravistas mais poder no Congresso.</li>
        <li><b>O tráfico de escravos.</b> O Congresso não podia proibir a entrada de pessoas escravizadas no país antes de ${M.FIFTHS.tradeUntil}. (Ele proibiu o tráfico assim que pôde, a partir de 1º de janeiro de 1808.)</li>
        <li><b>Os fugitivos.</b> As pessoas que fugiam da escravidão para outro estado tinham de ser devolvidas.</li>
      </ul>
      <p>Muitos delegados não gostavam da escravidão, e alguns esperavam que ela acabasse sozinha. Mas temiam que os estados do Sul se recusassem a entrar em uma união que a ameaçasse. Esses compromissos mantiveram os estados unidos e deixaram a questão da escravidão para os americanos seguintes disputarem.</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "Cadeiras na Câmara",
  },
  {
    kicker: '4.4', title: "Separação de poderes", sub: "três poderes",
    body: `
      <p class="lede">A Constituição divide o poder do governo nacional entre três poderes, para que nenhuma pessoa ou grupo tenha todo ele.</p>
      <table class="data"><tr><th>poder</th><th>quem</th><th>função</th><th>artigo</th></tr>
        ${row('legislative', "O Congresso: a Câmara e o Senado", "faz as leis", 'I')}
        ${row('executive', "o presidente", "executa e faz cumprir as leis", 'II')}
        ${row('judicial', "a Suprema Corte e os tribunais inferiores", "decide o que as leis significam e resolve disputas", 'III')}</table>
      <p>A ideia veio do escritor francês Montesquieu, que defendia que a liberdade fica mais segura quando os poderes do governo são separados. Os autores da Constituição tinham visto o que um governante com todo o poder podia fazer: tinham acabado de lutar uma guerra contra um rei.</p>
      <p>Cada poder é escolhido de um jeito diferente: os representantes pelos eleitores a cada dois anos, os senadores a cada seis anos (pelas assembleias estaduais até 1913), o presidente a cada quatro anos pelo Colégio Eleitoral, e os juízes pelo presidente com a aprovação do Senado, para servir enquanto tiverem boa conduta.</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "Os três poderes",
  },
  {
    kicker: '4.5', title: "Freios e contrapesos", sub: "cada poder pode limitar os outros",
    body: `
      <p class="lede">Separar os poderes não bastava. Os autores da Constituição também deram a cada poder meios de <b>controlar</b>, ou limitar, os outros, para que o poder fique em <b>equilíbrio</b>.</p>
      <p>Veja a seta vermelha passar de um poder para outro:</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>Derrubar um veto é difícil de propósito. Hoje a Câmara tem ${M.OVERRIDE.house} membros e o Senado ${M.OVERRIDE.senate}, então derrubar um veto exige ${M.need(M.OVERRIDE.house)} votos na Câmara e ${M.need(M.OVERRIDE.senate)} no Senado (se todos os membros votarem).</p>
      <p>O poder dos tribunais de declarar uma lei inconstitucional, a <b>revisão judicial</b>, não está escrito na Constituição. A Suprema Corte o afirmou em <i>Marbury v. Madison</i>, em 1803 (capítulo 6).</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Freios e contrapesos",
  },
  {
    kicker: '4.6', title: "Federalismo", sub: "poder dividido entre a nação e os estados",
    body: `
      <p class="lede">A Constituição também divide o poder entre o governo nacional e os governos estaduais. Isso se chama <b>federalismo</b>.</p>
      <ul class="rules">
        <li>Os <b>poderes delegados</b> pertencem ao governo nacional: ${M.POWERS.national.join(', ')}.</li>
        <li>Os <b>poderes reservados</b> pertencem aos estados: ${M.POWERS.state.join(', ')}. A Décima Emenda diz que os poderes não dados à nação são reservados aos estados ou ao povo.</li>
        <li>Os <b>poderes concorrentes</b> são compartilhados pelos dois: ${M.POWERS.shared.join(', ')}.</li>
      </ul>
      <p>Quando uma lei estadual entra em conflito com a Constituição ou com uma lei nacional, vale a lei nacional. O Artigo VI chama a Constituição e as leis nacionais de “the supreme Law of the Land”. Essa é a <b>cláusula de supremacia</b>.</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "Poderes nacionais, compartilhados e estaduais",
  },
  {
    kicker: '4.7', title: "Ratificação", sub: "Federalistas e antifederalistas, 1787–1790",
    body: `
      <p class="lede">A Constituição entraria em vigor quando ${M.NEEDED} dos 13 estados a ratificassem (aprovassem), cada um em uma convenção especial.</p>
      <p>Os americanos discutiram o assunto por meses. Os <b>federalistas</b> a apoiavam: a nação precisava de um governo mais forte para sobreviver. Alexander Hamilton, James Madison e John Jay escreveram ${M.FEDERALIST} ensaios de jornal para defendê-la, hoje chamados de <i>O Federalista</i>. Os <b>antifederalistas</b>, como Patrick Henry, temiam que um governo nacional forte esmagasse os estados e as liberdades do povo. Acima de tudo, criticavam o fato de ela não ter uma <b>declaração de direitos</b>.</p>
      <p>Delaware ratificou primeiro, em ${M.RATIFY[0][1]}. New Hampshire foi o nono, em ${M.RATIFY[8][1]}, e a Constituição entrou em vigor. Mas Virgínia e Nova York, grandes e poderosos, ainda estavam decidindo; ratificaram depois que os federalistas prometeram acrescentar uma declaração de direitos. Rhode Island foi o último, em ${M.RATIFY[12][1]}.</p>
      <p>Veja os estados ficarem vermelhos à medida que cada um ratifica.</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Ratificação, estado por estado",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "O Congresso, o poder legislativo (Artigo I): a Câmara e o Senado fazem as leis.", facts: () => [["Câmara hoje", `${M.OVERRIDE.house} members`], ["Senado hoje", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "O presidente, o poder executivo (Artigo II): executa as leis e comanda as forças armadas.", facts: () => [['term', "4 anos"]] },
  judicial: { text: "A Suprema Corte, o poder judiciário (Artigo III): decide os casos sobre o que significam as leis e a Constituição.", facts: () => [["os juízes servem", "enquanto tiverem boa conduta"]] },
  checks: { text: "Freios e contrapesos: cada poder pode limitar os outros dois.", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "O Congresso da Confederação: uma casa, um voto por estado.", facts: () => [["as leis importantes precisam de", `${M.ART.pass} of ${M.ART.states}`], ["as mudanças precisam de", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "Os treze estados, iguais sob os Artigos, qualquer que fosse o seu tamanho.", facts: s => { const v = M.vote(s.c); return [["votando", v.half ? "uma emenda" : "uma lei importante"], ['yes', `${v.yes} de ${v.need} necessários`]]; } },
  chamber: { text: "Os treze estados, de norte a sul, como a Constituição os lista.", facts: s => [["plano mostrado", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "A Câmara dos Representantes: cadeiras por população.", facts: () => [["primeira Câmara", `${M.HOUSE} seats`], ["Virgínia", `${M.STATES[9][2]}`], ["Delaware", `${M.STATES[7][2]}`]] },
  senate: { text: "O Senado: dois senadores por estado.", facts: () => [["primeiro Senado", `${M.SENATE} seats`]] },
  national: { text: "Poderes delegados, do governo nacional.", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "Poderes reservados, dos estados.", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "Poderes concorrentes, dos dois.", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "Os treze estados. Cada um fez uma convenção para votar a Constituição.", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "Estados que ratificaram a Constituição.", facts: s => [["até agora", `${M.ratifiedBy(M.ratYear(s.c))} de 13`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "Estados que ainda estão decidindo.", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};
