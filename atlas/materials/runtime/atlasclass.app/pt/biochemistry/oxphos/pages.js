// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Fosforilação oxidativa", sub: "elétrons para o oxigênio, prótons para o outro lado, ATP produzido",
    body: `
      <p class="lede">A glicólise e o ciclo do ácido cítrico oxidam a glicose por completo, mas produzem apenas 4 ATP nesse processo. Quase toda a energia restante está nos elétrons carregados no NADH e no FADH<sub>2</sub>. A fosforilação oxidativa transforma esses elétrons em ATP.</p>
      <p>Ela ocorre em duas metades acopladas, ambas na membrana mitocondrial interna. A <b>cadeia respiratória</b> passa elétrons do NADH para o O<sub>2</sub> e usa a energia para bombear prótons para fora da matriz. A <b>ATP sintase</b> deixa os prótons voltarem e usa a energia deles para produzir ATP.</p>
      <p>O elo entre as duas não é um intermediário químico, mas um gradiente de prótons através da membrana. Peter Mitchell propôs essa ideia <b>quimiosmótica</b> em 1961, contra forte oposição, e ganhou o Prêmio Nobel de 1978 por ela.</p>
      <p>Este capítulo acompanha os elétrons pela escada redox, ao longo da cadeia, até o gradiente e através da turbina que produz ATP; depois soma o ATP por glicose e mostra o que os venenos fazem.</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "A cadeia respiratória",
  },
  {
    kicker: '6.1', title: "Os elétrons descem a ladeira", sub: "potencial de redução e energia livre",
    body: `
      <p class="lede">Cada transportador de elétrons tem um <b>potencial de redução padrão</b> <i>E</i>°′: o quanto ele retém elétrons. Os elétrons fluem espontaneamente de um transportador com <i>E</i>°′ menor para outro com <i>E</i>°′ maior, liberando energia livre.</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>Aqui <i>n</i> é o número de elétrons e <i>F</i> = ${M.F} kJ/(V·mol), a constante de Faraday.</p>
      <table class="data">
        <tr><th>par redox</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>Exemplo resolvido.</b> Dois elétrons do NADH para o oxigênio: Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V. Então Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol, mais que suficiente para vários ATP, a cerca de 50 kJ/mol cada na célula.</p>
      <p>A cadeia libera essa energia em etapas, não de uma só vez, para que a parte de cada etapa possa ser captada.</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "Descendo a escada",
  },
  {
    kicker: '6.2', title: "A cadeia respiratória", sub: "quatro complexos e dois transportadores móveis",
    body: `
      <p class="lede">A cadeia é formada por quatro grandes complexos proteicos na membrana interna, ligados por dois pequenos transportadores móveis: a ubiquinona (Q), dentro da membrana, e o citocromo <i>c</i>, na face externa.</p>
      <table class="data">
        <tr><th>complexo</th><th>função</th><th>H<sup>+</sup> para fora por 2 e<sup>−</sup></th></tr>
        <tr><td>I, NADH desidrogenase</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II, succinato desidrogenase</td><td>succinato → Q (via FADH<sub>2</sub>)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III, citocromo <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → cit <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV, citocromo oxidase</td><td>cit <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>Os elétrons do NADH passam por I, III e IV: ${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = <b>${M.H_NADH} H<sup>+</sup></b> bombeados. Os elétrons do succinato entram no Complexo II, a própria succinato desidrogenase do ciclo do ácido cítrico, e pulam o Complexo I: <b>${M.H_SUCC} H<sup>+</sup></b>. É por isso que o FADH<sub>2</sub> vale menos que o NADH.</p>
      <p>O Complexo IV entrega quatro elétrons a um O<sub>2</sub>, formando duas H<sub>2</sub>O. O oxigênio é o aceptor final de elétrons; sem ele, toda a cadeia para e o NADH não pode mais ser reoxidado aqui.</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "Elétrons passam, prótons saem",
  },
  {
    kicker: '6.3', title: "A força próton-motriz", sub: "uma bateria através da membrana",
    body: `
      <p class="lede">Bombear prótons para fora da matriz cria dois gradientes ao mesmo tempo: um gradiente de concentração (a matriz fica mais alcalina) e um elétrico (o lado de fora fica positivo).</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>Exemplo resolvido.</b> Em mitocôndrias em respiração, o ΔpH é de cerca de ${M.PMF.dpH} e o Δψ de cerca de ${M.PMF.dpsi} V. A 37 °C, a parte química é 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol e a parte elétrica é ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol. Cada próton bombeado para fora armazena cerca de <b>${M.dGH.toFixed(0)} kJ/mol</b>, a maior parte como voltagem.</p>
      <p>Para um NADH, ${M.H_NADH} prótons armazenam cerca de ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol dos ${Math.abs(M.dGtotal).toFixed(0)} liberados pelos elétrons.</p>
      <p>A membrana interna é quase impermeável a prótons, então o gradiente se mantém até que os prótons voltem pela ATP sintase. O Δψ medido vai de cerca de 0.15 a 0.20 V; através de uma membrana de apenas cerca de 5 nm de espessura, isso é um campo elétrico de várias centenas de milhares de volts por centímetro.</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "Carga e pH através da membrana",
  },
  {
    kicker: '6.4', title: "ATP sintase", sub: "um motor rotativo funcionando ao contrário",
    body: `
      <p class="lede">A ATP sintase é uma turbina. Os prótons que voltam à matriz pela parte de membrana dela, F<sub>o</sub>, giram um anel de subunidades c e o eixo γ preso a ele. O eixo gira dentro de F<sub>1</sub>, onde o ATP é produzido.</p>
      <p><b>O mecanismo de mudança de ligação</b> (Paul Boyer). A F<sub>1</sub> tem três subunidades β catalíticas. O eixo γ assimétrico força cada uma a uma forma diferente a cada instante:</p>
      <ul>
        <li><b>frouxa</b> (L): liga ADP e P<sub>i</sub>;</li>
        <li><b>apertada</b> (T): produz ATP, que dentro do sítio está quase em equilíbrio com ADP + P<sub>i</sub>;</li>
        <li><b>aberta</b> (O): libera o ATP pronto.</li>
      </ul>
      <p>Cada giro de 120° de γ faz cada sítio avançar um passo, então <b>${M.SYN.perTurn} ATP por volta completa</b>. A energia não vai para formar a ligação, mas para liberar o ATP firmemente ligado. Em 1997, Noji e colegas colaram um filamento fluorescente de actina ao γ e o viram girar ao microscópio.</p>
      <p><b>Prótons por ATP.</b> O anel c dos mamíferos tem ${M.SYN.c} subunidades, então uma volta completa exige ${M.SYN.c} prótons para ${M.SYN.perTurn} ATP: ${(M.SYN.c / M.SYN.perTurn).toFixed(2)} cada. Levar o P<sub>i</sub> para a matriz custa mais um, então cerca de ${M.hPerATP.toFixed(1)}, geralmente arredondado para <b>4</b>.</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "A turbina gira",
  },
  {
    kicker: '6.5', title: "O saldo de ATP", sub: "quanto ATP uma glicose produz",
    body: `
      <p class="lede">A cerca de 4 prótons por ATP, o NADH (${M.H_NADH} prótons) vale ${M.PO.nadh} ATP e o FADH<sub>2</sub> (${M.H_SUCC}) vale ${M.PO.fadh2}. Essas são as <b>razões P/O</b>: ATP produzido por par de elétrons transferido ao oxigênio.</p>
      <table class="data">
        <tr><th>fonte, por glicose</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>total</th><th>${M.total(1)} ou ${M.total(2)}</th></tr>
      </table>
      <p>O NADH produzido pela glicólise está no citosol, e a membrana interna não tem transportador para ele. Seus elétrons entram por uma lançadeira. A <b>lançadeira malato–aspartato</b> (fígado, coração) os entrega ao NAD<sup>+</sup> da matriz, valendo ${M.PO.nadh} ATP cada. A <b>lançadeira do glicerol 3-fosfato</b> (músculo esquelético, cérebro) os entrega ao FAD e depois à Q, valendo apenas ${M.PO.fadh2}.</p>
      <p>Dos ${M.total(1)}, apenas 4 vêm da fosforilação em nível de substrato (2 na glicólise, 2 GTP no ciclo). Os outros ${M.total(1) - 4}, quase 90%, são produzidos pela ATP sintase.</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "ATP por glicose",
  },
  {
    kicker: '6.6', title: "Venenos e desacopladores", sub: "bloqueando o fluxo ou provocando um curto-circuito",
    body: `
      <p class="lede">Como a cadeia e a sintase estão acopladas, bloquear qualquer uma delas para as duas, e romper o acoplamento deixa a cadeia funcionar sem produzir ATP.</p>
      <p><b>Os inibidores da cadeia</b> interrompem o fluxo de elétrons em um complexo. Tudo que está a montante permanece reduzido, nada é bombeado e a síntese de ATP para:</p>
      <table class="data">
        <tr><th>bloqueia</th><th>inibidor</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP sintase (F<sub>o</sub>)</td><td>oligomicina</td></tr>
      </table>
      <p>O cianeto se liga ao ferro do heme <i>a</i><sub>3</sub> do Complexo IV, onde o oxigênio deveria se ligar, e por isso mata em minutos. A oligomicina bloqueia o canal de prótons da ATP sintase; sem caminho de volta para os prótons, o gradiente aumenta até que as bombas não consigam mais empurrar contra ele, e o fluxo de elétrons também para.</p>
      <p><b>Os desacopladores</b> deixam os prótons voltarem através da membrana sem passar pela ATP sintase. O 2,4-dinitrofenol (DNP), um ácido fraco que se dissolve nas membranas, os transporta; foi vendido como remédio para emagrecer na década de 1930 e matou pessoas por superaquecimento. A gordura marrom faz a mesma coisa de propósito: a <b>UCP1</b> (termogenina) abre um vazamento de prótons, e a energia sai como calor, que mantém aquecidos os recém-nascidos e os animais em hibernação.</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "O cianeto para a cadeia",
  },
];

export const PLATES = {
  rungs: { text: "Os transportadores ordenados pelo potencial de redução padrão. Os elétrons descem do topo (E°′ baixo) até a base (E°′ alto).", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "Dois elétrons de um NADH, liberados etapa por etapa a caminho do oxigênio.", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "A membrana mitocondrial interna, dobrada em cristas em uma mitocôndria real e quase impermeável a prótons.", facts: () => [] },
  complexes: { text: "Complexos I a IV. I, III e IV são bombas de prótons; o II passa os elétrons do succinato para a Q.", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "A ubiquinona leva elétrons dentro da membrana de I e II até III; o citocromo c os leva de III a IV na face externa.", facts: () => [] },
  electrons: { text: "O par de elétrons de um NADH, passando de transportador em transportador.", facts: s => [['stage', ['NADH', "Complexo I", 'Q', "Complexo III", "cit c", "Complexo IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "Os prótons que cada complexo bombeia da matriz para o espaço intermembranas enquanto o par passa.", facts: () => [["por NADH", `${M.H_NADH}`], ["por succinato", `${M.H_SUCC}`]] },
  poison: { text: "O cianeto segura o Complexo IV. Os elétrons esperam no citocromo c, e nenhum próton é bombeado em lugar algum.", facts: () => [] },
  gradient: { text: "Mais prótons fora do que dentro, e o lado de fora positivo: ambos empurram os prótons de volta para a matriz.", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "A energia livre de levar um próton de volta para dentro, dividida em suas partes de concentração e de voltagem.", facts: () => [["parte do ΔpH", `${M.dGchem.toFixed(1)} kJ/mol`], ["parte do Δψ", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "A membrana interna, com a Fo, o canal de prótons, inserida nela.", facts: () => [] },
  rotor: { text: "O anel c e o eixo γ giram juntos. A curvatura de γ empurra cada sítio β para a forma seguinte.", facts: () => [["subunidades c", `${M.SYN.c}`], ["H⁺ por volta", `${M.SYN.c}`]] },
  f1: { text: "Cabeça F₁: três subunidades α e três β. Clara: aberta; azul-claro: frouxa, com ADP + Pᵢ; azul-escuro: apertada, produzindo ATP.", facts: () => [["ATP por volta", `${M.SYN.perTurn}`]] },
  hplus: { text: "Prótons voltando a favor do gradiente, cada um girando o anel em uma subunidade c.", facts: () => [["por ATP", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "ATP liberado do sítio aberto.", facts: () => [] },
  sources: { text: "Todo o ATP de uma glicose, por fonte, com a lançadeira malato–aspartato.", facts: () => [['total', `${M.total(1)} (${M.total(2)} com a lançadeira do glicerol 3-fosfato)`]] },
};
