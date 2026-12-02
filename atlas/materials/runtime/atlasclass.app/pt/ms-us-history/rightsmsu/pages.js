// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "A Declaração de Direitos e a cidadania", sub: "os direitos e como são protegidos",
    body: `
      <p class="lede">As dez primeiras emendas à Constituição são chamadas de <b>Declaração de Direitos</b> (Bill of Rights). Elas listam liberdades que o governo não pode tirar.</p>
      <p>Cada tábua da figura é uma emenda, lida em sequência. A Constituição diz como o governo funciona; a Declaração de Direitos diz o que ele não deve fazer com o povo.</p>
      <p>Este capítulo lê as dez emendas, mostra como qualquer emenda é acrescentada e pergunta o que significa ser cidadão, com direitos e deveres.</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "As dez emendas",
  },
  {
    kicker: '5.1', title: "Acrescentando uma Declaração de Direitos", sub: '1789–1791',
    body: `
      <p class="lede">Os antifederalistas tinham exigido uma declaração de direitos. Os federalistas prometeram uma para conseguir a ratificação e cumpriram a promessa.</p>
      <p>Em 1789, no primeiro Congresso, <b>James Madison</b> redigiu emendas baseadas nas constituições estaduais e na Declaração de Direitos da Virgínia. Em ${M.BOR.passed}, o Congresso enviou ${M.BOR.proposed} emendas aos estados.</p>
      <p>Naquela época havia ${M.BOR.states} estados, então três quartos deles, ${M.needOf(M.BOR.states, 3 / 4)}, precisavam ratificar. Em ${M.BOR.ratified}, as ${M.BOR.kept} que se tornaram a Declaração de Direitos foram ratificadas. (Uma das outras duas foi finalmente ratificada em 1992, como a 27.ª Emenda.)</p>
      <p>No início, a Declaração de Direitos limitava apenas o governo nacional. Depois da Guerra Civil, a Décima Quarta Emenda disse que nenhum estado pode tirar a vida, a liberdade ou a propriedade de alguém “sem o devido processo legal”, e os tribunais passaram a aplicar a maior parte da Declaração de Direitos também aos estados.</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "A Declaração de Direitos, ratificada em 1791",
  },
  {
    kicker: '5.2', title: "A Primeira Emenda", sub: "cinco liberdades",
    body: `
      <p class="lede">A Primeira Emenda protege cinco liberdades em uma só frase:</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>liberdade</th><th>o que ela protege</th></tr>
        ${row('religion', "o governo não pode criar uma igreja oficial nem impedir as pessoas de praticarem sua fé")}
        ${row('speech', "dizer o que você pensa, até criticar o governo")}
        ${row('press', "jornais e outros meios de comunicação publicarem sem a aprovação do governo")}
        ${row('assembly', "reunir-se de forma pacífica, como em um encontro ou uma marcha de protesto")}
        ${row('petition', "pedir ao governo que resolva um problema")}</table>
      <p>Esses direitos têm limites. Os tribunais já decidiram, por exemplo, que o governo pode punir falas que ameaçam com violência, e que as pessoas podem ser processadas por mentiras que prejudicam a reputação de alguém. Mas o governo não pode punir as pessoas só por terem ideias impopulares.</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "Cinco liberdades",
  },
  {
    kicker: '5.3', title: "Direitos das pessoas acusadas de crimes", sub: "Emendas IV, V, VI e VIII",
    body: `
      <p class="lede">Quatro das dez protegem as pessoas que o governo suspeita ou acusa de um crime. Os colonos se lembravam de soldados britânicos revistando casas e de julgamentos sem júri.</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>A Quinta Emenda diz que ninguém pode ser “deprived of life, liberty, or property, without due process of law” (privado da vida, da liberdade ou da propriedade sem o devido processo legal): o governo deve seguir procedimentos justos e definidos. A Oitava diz:</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>Esses direitos pertencem a todos os acusados, culpados ou inocentes. Um julgamento decide a culpa; até lá, o acusado é considerado inocente.</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "Direitos dos acusados",
  },
  {
    kicker: '5.4', title: "Os outros direitos", sub: "Emendas II, III, VII, IX e X",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>A Nona responde a uma preocupação de Madison: a de que listar alguns direitos pudesse sugerir que as pessoas não tinham outros. Ela diz que a lista não é completa.</p>
      <p>A Décima resume o federalismo:</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "Os outros direitos",
  },
  {
    kicker: '5.5', title: "Emendando a Constituição", sub: "Artigo V",
    body: `
      <p class="lede">Os fundadores sabiam que a Constituição precisaria de mudanças, então o Artigo V diz como emendá-la. Eles a tornaram difícil de mudar, para que só passassem mudanças com amplo apoio.</p>
      <ol>
        <li><b>Propor:</b> dois terços das duas casas do Congresso votam a favor (ou dois terços dos estados pedem uma convenção nacional, o que nunca aconteceu).</li>
        <li><b>Ratificar:</b> três quartos dos estados aprovam.</li>
      </ol>
      <p>Hoje isso significa ${M.NEED.house} de ${M.AMEND.house} deputados, ${M.NEED.senate} de ${M.AMEND.senate} senadores e ${M.NEED.states} de ${M.AMEND.states} estados. Só ${M.AMEND.total} emendas foram acrescentadas desde 1789. Algumas das mais recentes:</p>
      <table class="data"><tr><th>emenda</th><th>ratificada</th><th>o que fez</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Dois terços, depois três quartos",
  },
  {
    kicker: '5.6', title: "Cidadãos: direitos e deveres", sub: "por nascimento ou por naturalização",
    body: `
      <p class="lede">Quem nasce nos Estados Unidos é cidadão (Décima Quarta Emenda). Os imigrantes podem se tornar cidadãos por <b>naturalização</b>.</p>
      <p>Para ser naturalizada, uma pessoa geralmente precisa ter pelo menos ${M.NAT.age}, ter vivido nos EUA como residente permanente por ${M.NAT.years} anos (${M.NAT.married} se for casada com um cidadão), passar em provas de inglês e de educação cívica e fazer o Juramento de Lealdade. A figura percorre o caminho.</p>
      <table class="data"><tr><th>os cidadãos devem</th><th>os bons cidadãos também</th></tr>
        ${row("obedecer às leis", "votar nas eleições")}
        ${row("pagar impostos", "manter-se informados sobre os assuntos")}
        ${row("servir como jurado quando chamados", "ajudar a comunidade e se manifestar")}
        ${row("alistar-se no Serviço Seletivo (homens de 18 a 25 anos)", "respeitar os direitos e as opiniões dos outros")}</table>
      <p>As promessas da Constituição dependem de cidadãos que usam seus direitos e fazem a sua parte. O voto é o exemplo mais claro: desde a 26.ª Emenda (1971), os cidadãos podem votar aos 18 anos.</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "Tornar-se cidadão",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "A Primeira Emenda: religião, expressão, imprensa, reunião e petição.", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "Direitos das pessoas acusadas de crimes: Emendas IV, V, VI e VIII.", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "Os outros direitos: Emendas II, III, VII, IX e X.", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "A Primeira Emenda: uma frase, cinco liberdades.", facts: () => [] },
  freedoms: { text: "As cinco liberdades da Primeira Emenda.", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "O Congresso propõe uma emenda com o voto de dois terços de cada casa.", facts: () => [["Câmara", `${M.NEED.house} of ${M.AMEND.house}`], ["Senado", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "Três quartos dos estados precisam ratificar uma emenda.", facts: s => [["ratificadas até agora", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "Naturalização: as etapas que um imigrante percorre para se tornar cidadão.", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "Um imigrante se tornando cidadão.", facts: s => [["etapas concluídas", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "Cidadãos por nascimento: todos os nascidos nos Estados Unidos (Décima Quarta Emenda).", facts: () => [] },
};
