// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Avaliando argumentos", sub: "a afirmação está bem sustentada?",
    body: `
      <p class="lede">Um <b>argumento</b> tenta convencer você de que uma afirmação é verdadeira. Antes de aceitá-lo, teste como ele foi construído.</p>
      <p>Este capítulo avalia um argumento, tirado da carta de um aluno ao conselho da escola: “${M.CLAIM}” A figura o monta como um prédio: a afirmação no topo, os motivos sustentando-a e as evidências embaixo.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "Um argumento, construído",
  },
  {
    kicker: "5.1 · 6º ano", title: "Afirmações, motivos e evidências", sub: "as três partes de um argumento",
    body: `
      <p class="lede">A <b>afirmação</b> é aquilo em que o autor quer que você acredite. Os <b>motivos</b> dizem por que ela é verdadeira. A <b>evidência</b> (fatos, números, exemplos, declarações de especialistas) mostra que cada motivo é verdadeiro.</p>
      <p>A carta dá três motivos. “${r1.reason}”: a evidência dele é que ${r1.evidence}. “${r2.reason}”: ${r2.evidence}.</p>
      <p>O terceiro motivo, “${r3.reason}”, não tem nenhuma evidência e nem sequer é verdade para todo mundo. Na figura, ele não tem nada embaixo e fica inclinado. Quando você analisa um argumento, confira se todo motivo tem evidência; um motivo sem ela não sustenta a afirmação.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "Um motivo sem nada embaixo",
  },
  {
    kicker: "5.2 · 8º ano", title: "Evidência relevante e suficiente", sub: "ela combina, e há o bastante?",
    body: `
      <p class="lede">Uma boa evidência é <b>relevante</b>: ela trata do motivo que sustenta. E é <b>suficiente</b>: há o bastante dela para convencer.</p>
      <p>Para o motivo “${r1.reason}”, são oferecidas três peças. ${M.OFFERED.map(o => `“${o.text}” é ${o.relevant ? 'relevant' : 'irrelevant'}.`).join(' ')}</p>
      <p>Um fato relevante ajuda; dois, de tipos diferentes de fonte (a descoberta de um especialista e uma pesquisa local), formam um argumento bem mais forte. Uma evidência irrelevante, por mais verdadeira que seja, não acrescenta nada: na figura, ela cai. Fique atento a ela nos argumentos que ler, porque ela pode fazer um argumento parecer mais longo e mais forte do que é.</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "Evidência que combina e evidência que cai",
  },
  {
    kicker: "5.3 · 6º ano", title: "Fatos e opiniões", sub: "o que pode ser conferido e o que pode ser discutido",
    body: `
      <p class="lede">Um <b>fato</b> pode ser conferido e provado verdadeiro ou falso. Uma <b>opinião</b> é uma crença ou um julgamento sobre o qual as pessoas podem discordar.</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "é um fato" : "é uma opinião"}.`).join(' ')}</p>
      <p>As palavras de opinião entregam: <i>best, worst, should, amazing</i>. Os argumentos precisam dos dois: a afirmação costuma ser uma opinião, e a evidência deve ser feita de fatos. Um argumento cuja “evidência” é mais opinião é fraco.</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "Separando fatos de opiniões",
  },
  {
    kicker: "5.4 · 7º ano", title: "Ponto de vista e viés", sub: "o que um autor deixa de fora",
    body: `
      <p class="lede">Todo argumento tem um <b>ponto de vista</b>. Ele tem <b>viés</b> quando apresenta um lado de forma injusta: deixando de fora o outro lado ou usando palavras carregadas.</p>
      <p>O argumento a favor de um início mais tarde: ${M.FOR.join('; ')}. O argumento contra: ${M.AGAINST.join('; ')}. Um autor justo pesa os dois e ainda assim defende um lado. Um autor com viés deixa o outro lado de fora, e a balança pende.</p>
      <p>A <b>linguagem carregada</b> usa palavras escolhidas pela emoção forte que carregam: ${M.LOADED.map(w => `“${w.loaded}” no lugar de “${w.plain}”`).join(', ')}. Pergunte qual é o propósito do autor, o que está faltando e se as palavras são justas.</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "Uma balança inclinada",
  },
  {
    kicker: "5.5 · 8º ano", title: "Falácias", sub: "raciocínios que só parecem dar apoio",
    body: `
      <p class="lede">Uma <b>falácia</b> é um erro de raciocínio. Ela pode soar convincente, mas não prova a afirmação.</p>
      <table class="data"><tr><th>falácia</th><th>exemplo</th><th>o erro</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>Cada uma parece um pilar sob a afirmação, mas nenhuma aguenta peso. Quando você identificar uma, dê o nome dela e explique o erro.</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "Cinco pilares que cedem",
  },
];

export const PLATES = {
  evidence: { text: "Evidências: os fatos sob cada motivo.", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "Motivos: por que a afirmação é verdadeira. Um deles não tem evidência embaixo.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "sem provas"]) },
  claim: { text: "A afirmação: o que a carta quer que o conselho acredite.", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "Um motivo, esperando apoio.", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "A evidência oferecida para o motivo, uma peça de cada vez.", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["esta peça", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "Fatos: afirmações que podem ser conferidas.", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "Opiniões: julgamentos com os quais as pessoas podem discordar.", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "Afirmações de cartas sobre o horário de início.", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["esta", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "O pivô da balança.", facts: () => [] },
  beam: { text: "O travessão: nivelado quando os dois lados são pesados.", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "O lado que o autor mantém.", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "O lado que um autor com viés deixa de fora.", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "A afirmação, apoiada no que parece sustentação.", facts: () => [] },
  fallacies: { text: "Cinco falácias comuns.", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "A falácia sendo testada: ela cede.", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};
