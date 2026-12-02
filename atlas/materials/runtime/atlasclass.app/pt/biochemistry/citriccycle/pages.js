// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "O ciclo do ácido cítrico", sub: "dois carbonos entram, dois CO₂ saem",
    body: `
      <p class="lede">A glicólise deixa a maior parte da energia da glicose no piruvato. O ciclo do ácido cítrico, na matriz mitocondrial, termina o trabalho: oxida o grupo acetila de dois carbonos a dois CO<sub>2</sub> e carrega os elétrons em transportadores.</p>
      <p>A figura é o ciclo. Um grupo acetila (carbonos vermelhos) se une ao <b>oxaloacetato</b> de quatro carbonos para formar o citrato de seis carbonos. Oito etapas depois, dois carbonos saíram como CO<sub>2</sub> e o oxaloacetato está de volta, pronto para a próxima acetila. No caminho, o ciclo produz ${Y.nadh} NADH, ${Y.fadh2} FADH<sub>2</sub> e ${Y.gtp} GTP.</p>
      <p>Ele é chamado de <b>ciclo de Krebs</b> em homenagem a Hans Krebs, que o desvendou em 1937, e de <b>ciclo dos ácidos tricarboxílicos (TCA)</b> por causa dos três grupos carboxila do citrato.</p>
      <p>Este capítulo vai do piruvato ao acetil-CoA, percorre as oito etapas, passa pelo balanço de energia do ciclo e por seus controles, e termina com a gordura: o outro combustível que alimenta o ciclo, dois carbonos de cada vez.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "O ciclo, uma volta",
  },
  {
    kicker: '5.1', title: "Do piruvato ao acetil-CoA", sub: "o complexo da piruvato desidrogenase",
    body: `
      <p class="lede">O piruvato entra na mitocôndria e é oxidado: seu grupo carboxila sai como CO<sub>2</sub>, e os dois carbonos restantes são ligados à coenzima A.</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>O <b>complexo da piruvato desidrogenase</b> reúne três enzimas, muitas cópias de cada uma, montadas em uma única partícula: a E1 remove o CO<sub>2</sub>, a E2 transfere o grupo acetila para a CoA, a E3 passa os elétrons ao NAD<sup>+</sup>. O intermediário nunca sai do complexo; um braço lipoil longo e flexível na E2 o leva de um sítio ativo ao seguinte.</p>
      <table class="data">
        <tr><th>cofator</th><th>vindo da vitamina</th><th>usado por</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>A falta de tiamina (vitamina B<sub>1</sub>) prejudica gravemente essa etapa. A doença resultante, o <b>beribéri</b>, atinge primeiro os nervos e o coração, porque o cérebro funciona quase inteiramente com glicose.</p>
      <p>A etapa é irreversível. Os animais não conseguem transformar acetil-CoA de volta em piruvato, e por isso não podem produzir glicose a partir de ácidos graxos, cujos carbonos chegam todos como acetil-CoA.</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "O piruvato perde um carbono",
  },
  {
    kicker: '5.2', title: "Oito etapas", sub: "condensar, rearranjar, oxidar, regenerar",
    body: `
      <p class="lede">O ciclo tem um plano simples: construir um ácido de seis carbonos, retirar dois carbonos como CO<sub>2</sub> com duas oxidações e depois reconstruir o oxaloacetato a partir do resíduo de quatro carbonos com mais duas.</p>
      <table class="data">
        <tr><th>etapa</th><th>enzima</th><th>produto</th><th>libera</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li>A <b>etapa 1</b> condensa o acetil-CoA com o oxaloacetato; a hidrólise do tioéster a torna fortemente favorável.</li>
        <li>A <b>etapa 2</b> move a hidroxila para um carbono que pode ser oxidado.</li>
        <li>As <b>etapas 3 e 4</b> são <b>descarboxilações oxidativas</b>: cada uma libera CO<sub>2</sub> e NADH. A α-cetoglutarato desidrogenase funciona exatamente como o complexo da piruvato desidrogenase, com os mesmos cofatores.</li>
        <li>A <b>etapa 5</b> usa a energia do tioéster do succinil-CoA para produzir GTP (ou ATP), a fosforilação em nível de substrato.</li>
        <li>As <b>etapas 6 a 8</b> transformam o succinato de volta em oxaloacetato: uma oxidação que produz FADH<sub>2</sub>, uma hidratação e uma oxidação que produz NADH. A succinato desidrogenase é a única enzima do ciclo ligada à membrana interna; ela é também o Complexo II da cadeia respiratória.</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "Percorrendo as oito etapas",
  },
  {
    kicker: '5.3', title: "O que uma volta rende", sub: "e para onde vão os carbonos",
    body: `
      <p class="lede">O ciclo em si produz quase nenhum ATP. Seu produto são elétrons, levados por NADH e FADH<sub>2</sub> à cadeia respiratória, onde valem a maior parte do ATP que a célula produz.</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>Exemplo resolvido.</b> Cada NADH vale cerca de ${P.nadh} ATP na fosforilação oxidativa, e cada FADH<sub>2</sub> cerca de ${P.fadh2} (Capítulo 6). Uma volta vale ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} ATP. Uma glicose produz dois acetil-CoA, de modo que o ciclo vale ${2 * M.atpPerAcetyl} ATP por glicose, contra os 2 da glicólise.</p>
      <p><b>Seguindo os carbonos.</b> Os dois carbonos que saem como CO<sub>2</sub> nas etapas 3 e 4 não são os dois que acabaram de entrar. Na figura, os carbonos da acetila (vermelhos) sobrevivem à volta; o CO<sub>2</sub> vem dos carbonos do oxaloacetato (pretos). Os carbonos da acetila só são perdidos em voltas posteriores. Ao longo de muitas voltas, todo carbono do acetil-CoA é oxidado, mas nenhuma volta isolada produz oxaloacetato a partir do acetil-CoA.</p>
      <p>Como o ciclo devolve seu oxaloacetato, uma pequena quantidade dele pode processar qualquer quantidade de acetil-CoA: ele é <b>catalítico</b>. Os intermediários retirados para a biossíntese (α-cetoglutarato para glutamato, oxaloacetato para aspartato, succinil-CoA para heme) precisam ser repostos, página 5.5.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "Os carbonos da acetila sobrevivem à volta",
  },
  {
    kicker: '5.4', title: "O balanço de energia do ciclo", sub: "uma etapa desfavorável, puxada pela seguinte",
    body: `
      <p class="lede">A maioria das etapas é favorável, mas a última, do malato ao oxaloacetato, é fortemente desfavorável em condições padrão. O ciclo continua girando mesmo assim.</p>
      <table class="data">
        <tr><th>etapa</th><th>enzima</th><th>Δ<i>G</i>′° (kJ/mol)</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>A etapa 8, a malato desidrogenase, tem Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol. Na célula ela avança porque a citrato sintase, etapa 1, remove o oxaloacetato tão depressa quanto ele se forma, com Δ<i>G</i>′° = ${sgn(M.CYCLE[0][3])} kJ/mol. A concentração de oxaloacetato na mitocôndria permanece abaixo de um micromolar, o que torna <i>RT</i> ln <i>Q</i> da etapa 8 grande e negativo.</p>
      <p>Essa é a regra geral: as etapas de uma via não precisam ser favoráveis cada uma, apenas o Δ<i>G</i> real de cada etapa na célula, e isso pode ser conseguido retirando os produtos.</p>
      <p>Para uma volta, os valores de Δ<i>G</i>′° somam ${f1(M.sumDG0)} kJ/mol (as duas etapas parciais da aconitase contadas juntas como a etapa 2). As grandes liberações ocorrem nas três etapas efetivamente irreversíveis, e é nelas que o ciclo é controlado.</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "ΔG°′ de cada etapa",
  },
  {
    kicker: '5.5', title: "Controle e reposição", sub: "etapas reguladas e reações anapleróticas",
    body: `
      <p class="lede">O ciclo só gira tão depressa quanto a cadeia respiratória consegue receber seu NADH. Ele é freado em suas etapas irreversíveis e reabastecido quando seus intermediários são retirados.</p>
      <ul>
        <li>A <b>piruvato desidrogenase</b> (a porta de entrada do ciclo) é inibida por seus produtos, o acetil-CoA e o NADH, e pelo ATP. Ela também é desligada pela fosforilação feita pela PDH quinase, que esses mesmos sinais ativam; a PDH fosfatase, ativada pelo Ca<sup>2+</sup> no músculo em atividade, a liga de novo.</li>
        <li>A <b>citrato sintase</b> é inibida pelo NADH, pelo succinil-CoA e pelo próprio citrato.</li>
        <li>A <b>isocitrato desidrogenase</b> é ativada pelo ADP e pelo Ca<sup>2+</sup> e inibida pelo ATP.</li>
        <li>A <b>α-cetoglutarato desidrogenase</b> é inibida por seus produtos, o succinil-CoA e o NADH, e ativada pelo Ca<sup>2+</sup>.</li>
      </ul>
      <p>A lógica: uma razão NADH/NAD<sup>+</sup> ou ATP/ADP alta indica que a célula tem energia, e o ciclo desacelera; o Ca<sup>2+</sup>, o sinal da contração muscular, o acelera antes que o ATP tenha chance de cair.</p>
      <p><b>Anaplerose</b> (“preenchimento”). A reação de reposição mais importante é a da <b>piruvato carboxilase</b>: piruvato + CO<sub>2</sub> + ATP → oxaloacetato. O acetil-CoA a ativa, de modo que, quando grupos acetila se acumulam por falta de oxaloacetato para se unir, a célula produz mais oxaloacetato.</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "As etapas reguladas",
  },
  {
    kicker: '5.6', title: "As gorduras alimentam o ciclo", sub: "β-oxidação, dois carbonos de cada vez",
    body: `
      <p class="lede">Os ácidos graxos são o combustível mais rico do corpo. Na mitocôndria eles são cortados em acetil-CoA, dois carbonos de cada vez, e cada rodada também produz um FADH<sub>2</sub> e um NADH.</p>
      <p>Um ácido graxo é primeiro <b>ativado</b> em seu tioéster de CoA no citosol, ao custo de duas ligações fosfoanidrido (ATP → AMP + PP<sub>i</sub>), e levado à matriz pela lançadeira da carnitina. Depois, cada rodada de <b>β-oxidação</b> tem quatro etapas: uma oxidação (FADH<sub>2</sub>), uma hidratação, uma segunda oxidação (NADH) e a tiólise pela CoA, que corta o acetil-CoA e deixa uma cadeia com dois carbonos a menos.</p>
      <p><b>Exemplo resolvido: o palmitato</b> (${M.PALM.n} carbonos). ${M.rounds} rodadas o cortam em ${M.rounds + 1} acetil-CoA (a última rodada deixa dois):</p>
      <table class="data">
        <tr><th></th><th>quantidade</th><th>ATP cada</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>acetil-CoA, pelo ciclo</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>ativação</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>total</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>O palmitato (massa molar 256 g/mol) rende ${M.palmATP} ATP; a glicose (180 g/mol) rende cerca de 32. Por grama, a gordura rende cerca de ${f1((M.palmATP / 256) / (32 / 180))} vezes mais ATP que o açúcar, e é armazenada sem água.</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "Palmitato, cortado em oito",
  },
];

export const PLATES = {
  pyruvate: { text: "Piruvato, vindo da glicólise. Seu carbono da carboxila sai como CO₂; os outros dois formam o grupo acetila (vermelho).", facts: () => [['carbons', '3']] },
  coa: { text: "Coenzima A: um longo transportador que termina em um tiol. O grupo acetila viaja nela como um tioéster de alta energia.", facts: () => [["da vitamina", "pantotenato (B₅)"]] },
  complex: { text: "O complexo da piruvato desidrogenase: E1, E2 e E3, com cinco cofatores, passando o intermediário de um sítio a outro.", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "O NAD⁺ recebe os dois elétrons retirados do piruvato e se torna NADH.", facts: () => [] },
  co2: { text: "O primeiro carbono da degradação da glicose a ser totalmente oxidado.", facts: () => [] },
  stations: { text: "Os oito intermediários. O oxaloacetato, usado na etapa 1, é produzido de novo na etapa 8.", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "O esqueleto de carbono percorrendo o ciclo. Vermelho: os dois carbonos do acetil-CoA desta volta. Preto: os quatro do oxaloacetato, dois dos quais saem como CO₂.", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["próxima etapa", M.CYCLE[k][2]]]; } },
  outputs: { text: "Por volta: 2 CO₂ (etapas 3, 4), 3 NADH (etapas 3, 4, 8), 1 FADH₂ (etapa 6), 1 GTP (etapa 5).", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "As três etapas longe do equilíbrio dentro do ciclo, cada uma regulada pelo estado de energia da célula.", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "Citrato sintase (etapa 1) e malato desidrogenase (etapa 8). A grande queda da primeira puxa a segunda, desfavorável.", facts: () => [["etapa 1", `${M.CYCLE[0][3]} kJ/mol`], ["etapa 8", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "As outras etapas, com suas variações de energia livre padrão.", facts: () => [["soma dos oito", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "Palmitoil-CoA, encurtando dois carbonos a cada rodada a partir da extremidade da CoA.", facts: s => [["rodadas concluídas", `${M.palmDone(s.c)} of ${M.rounds}`], ["carbonos restantes", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "O acetil-CoA cortado, cada um prestes a percorrer o ciclo do ácido cítrico.", facts: () => [["do palmitato", `${M.rounds + 1}`]] },
  carriers: { text: "Um FADH₂ e um NADH por rodada, para a cadeia respiratória.", facts: () => [["por palmitato", `${M.rounds} each`], ["ATP total", `${M.palmATP}`]] },
};
