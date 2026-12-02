// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Função das proteínas", sub: "ligando o oxigênio, uma subunidade de cada vez",
    body: `
      <p class="lede">Quase tudo o que as proteínas fazem começa com a ligação: uma molécula se encaixa em um sítio, e a proteína a segura, a move ou a transforma. O transporte de oxigênio mostra a ligação em sua forma mais clara.</p>
      <p>A figura mostra o quanto duas proteínas que ligam oxigênio estão ocupadas à medida que a pressão de oxigênio aumenta. A <b>mioglobina</b> (azul) armazena oxigênio no músculo; é uma cadeia com um heme. A <b>hemoglobina</b> (vermelha) transporta oxigênio nas hemácias; são quatro cadeias, cada uma com um heme, e suas subunidades se comunicam entre si.</p>
      <p>Essa comunicação dá à hemoglobina sua curva em forma de S, e é a forma de S que lhe permite captar oxigênio nos pulmões e liberar boa parte dele nos tecidos.</p>
      <p>Este capítulo constrói a ideia aos poucos: um sítio de ligação e sua constante de dissociação; por que uma proteína com um só sítio não consegue entregar bem; como quatro subunidades alternam entre um estado de baixa afinidade e um de alta afinidade; como medir a cooperatividade; e como o ácido, o CO<sub>2</sub>, o BPG, o monóxido de carbono e a troca de um único aminoácido atuam por meio dessa alternância.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "Duas maneiras de ligar oxigênio",
  },
  {
    kicker: '2.1', title: "Um sítio de ligação", sub: "a constante de dissociação e a hipérbole",
    body: `
      <p class="lede">Uma proteína P liga um ligante L de modo reversível: P + L ⇌ PL. No equilíbrio, a constante de dissociação <i>K</i><sub>d</sub> relaciona as três concentrações.</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i> (teta) é a fração dos sítios de ligação que estão ocupados. Quando [L] = <i>K</i><sub>d</sub>, <i>θ</i> = ½: <b><i>K</i><sub>d</sub> é a concentração de ligante que ocupa metade dos sítios</b>. Um <i>K</i><sub>d</sub> menor significa ligação mais forte (maior afinidade).</p>
      <p>A curva é uma <b>hipérbole</b>. Ela sobe rápido no início e depois se achata à medida que os sítios acabam: ir de meio ocupada a 90% ocupada exige nove vezes o <i>K</i><sub>d</sub>, e os últimos sítios só se enchem em [L] muito alta.</p>
      <p><b>Exemplo resolvido.</b> A proteína da figura (hipotética) tem <i>K</i><sub>d</sub> = ${K} µM. Em [L] = ${L4} µM, <i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}: ${pc(M.theta(L4, K))} dos sítios estão ocupados.</p>
      <p>Para um gás como o O<sub>2</sub>, a concentração é medida como pressão parcial, <i>p</i>O<sub>2</sub>, e a pressão de meia saturação é chamada de P<sub>50</sub>.</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "Ocupando um sítio",
  },
  {
    kicker: '2.2', title: "Armazenar o oxigênio e transportá-lo", sub: "por que uma hipérbole não consegue entregar",
    body: `
      <p class="lede">Um transportador precisa ligar o oxigênio onde ele é abundante e liberá-lo onde é escasso. Um único sítio com curva hiperbólica faz uma coisa ou outra, não as duas.</p>
      <p>Nos pulmões, a <i>p</i>O<sub>2</sub> é de cerca de ${O.lungs} torr (${f1(O.lungs * M.TORR_KPA)} kPa); no tecido em repouso, cerca de ${O.tissue} torr; no músculo em esforço intenso ela pode cair a ${O.exercise}.</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub> (torr)</th><th><i>θ</i> nos pulmões</th><th><i>θ</i> no tecido</th><th>entregue</th></tr>
        <tr><td>mioglobina</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>hemoglobina</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>A mioglobina se liga com tanta força que permanece quase cheia nos tecidos e não entregaria quase nada. Isso combina com sua função: manter um estoque de oxigênio dentro das células musculares, liberado somente quando o músculo fica com muito pouco.</p>
      <p>A curva da hemoglobina é <b>sigmoide</b> (em forma de S), mais íngreme justamente na faixa entre o tecido e os pulmões. Ela sai dos pulmões ${pc(hbL)} cheia e cede ${pc(hbL - hbT)} do seu oxigênio no tecido em repouso. No músculo em atividade, a ${O.exercise} torr, ela está apenas ${pc(hbE)} cheia, e assim entrega ${pc(hbL - hbE)}: a parte íngreme da curva responde à demanda automaticamente.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "Mioglobina e hemoglobina",
  },
  {
    kicker: '2.3', title: "Cooperatividade", sub: "quatro subunidades, dois estados",
    body: `
      <p class="lede">As quatro subunidades da hemoglobina alternam juntas entre duas formas. Ligar oxigênio em um heme faz os outros ligarem com mais facilidade: <b>cooperatividade positiva</b>.</p>
      <p>A hemoglobina é um tetrâmero de duas cadeias α (${M.HB.alpha} resíduos) e duas cadeias β (${M.HB.beta}), organizadas como dois dímeros αβ. Cada cadeia se dobra como a mioglobina e tem um heme: um íon Fe<sup>2+</sup> em um anel de porfirina, que liga uma molécula de O<sub>2</sub>.</p>
      <ul>
        <li>O <b>estado T</b> (tenso) tem baixa afinidade. É estabilizado por pontes salinas entre as subunidades e predomina quando não há oxigênio ligado.</li>
        <li>O <b>estado R</b> (relaxado) tem alta afinidade. Quando o O<sub>2</sub> se liga, o ferro se move para o plano do anel e arrasta consigo uma histidina e sua hélice. Isso tensiona as pontes salinas do estado T; um dímero αβ gira cerca de 15° em relação ao outro, e todo o tetrâmero passa para R.</li>
      </ul>
      <p>Na figura, o primeiro O<sub>2</sub> se liga com dificuldade a uma molécula no estado T; quando o segundo e o terceiro se ligam, os dímeros giram e os hemes restantes, agora em R, se enchem rapidamente. Quando o oxigênio sai, ocorre o inverso. O resultado é uma curva plana em <i>p</i>O<sub>2</sub> baixa, íngreme no meio e plana de novo perto da saturação.</p>
      <p>Dois modelos a descrevem: o modelo <b>concertado</b> (MWC), em que as quatro subunidades mudam de uma vez, e o modelo <b>sequencial</b>, em que cada subunidade muda ao se ligar e empurra suas vizinhas. A hemoglobina se comporta, em sua maior parte mas não perfeitamente, como prevê o modelo concertado.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "De T a R conforme o oxigênio se liga",
  },
  {
    kicker: '2.4', title: "Medindo a cooperatividade", sub: "a equação de Hill",
    body: `
      <p class="lede">A equação de Hill ajusta uma curva de ligação sigmoide com um número a mais, o coeficiente de Hill <i>n</i><sub>H</sub>, e a transforma em uma reta.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>Representada assim (um <b>gráfico de Hill</b>), a ligação é uma reta de inclinação <i>n</i><sub>H</sub> que cruza o zero em log P<sub>50</sub>.</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1: sem cooperatividade, uma hipérbole. A mioglobina.</li>
        <li><i>n</i><sub>H</sub> &gt; 1: cooperatividade positiva. A da hemoglobina é de cerca de ${O.n}.</li>
        <li><i>n</i><sub>H</sub> &lt; 1: cooperatividade negativa, ligar um ligante torna o seguinte mais difícil.</li>
      </ul>
      <p><i>n</i><sub>H</sub> não pode ser maior que o número de sítios (4 para a hemoglobina), valor que só alcançaria se os quatro se ligassem de uma vez. ${O.n} indica cooperatividade forte, mas não total. Os gráficos medidos da hemoglobina se curvam até a inclinação 1 nas pontas, onde a proteína está quase inteiramente no estado T ou no estado R; a figura desenha a reta de Hill idealizada.</p>
      <p><b>Exemplo resolvido.</b> Aumentar a <i>p</i>O<sub>2</sub> dez vezes multiplica <i>θ</i>/(1 − <i>θ</i>) por 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)} para a hemoglobina, mas apenas por 10 para a mioglobina.</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "O gráfico de Hill",
  },
  {
    kicker: '2.5', title: "Ajustando a curva", sub: "H⁺, CO₂ e BPG",
    body: `
      <p class="lede">Moléculas que se ligam em outro ponto da hemoglobina, e não no heme, deslocam sua curva. São reguladores <b>alostéricos</b>, e todos favorecem o estado T.</p>
      <p><b>O efeito Bohr.</b> O tecido em atividade produz CO<sub>2</sub> e ácido. O H<sup>+</sup> protona algumas histidinas, que então formam pontes salinas do estado T; o CO<sub>2</sub> se liga às extremidades amino das cadeias como carbamato, acrescentando mais pontes. Ambos reduzem a afinidade e deslocam a curva para a direita justamente onde o oxigênio é necessário. No sangue total, log P<sub>50</sub> aumenta cerca de ${-M.BOHR.coef} para cada unidade que o pH diminui:</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>A ${O.tissue} torr, isso reduz a hemoglobina de ${pc(hbT)} para ${pc(hbTlow)} de saturação: ${pc(hbT - hbTlow)} a mais do seu oxigênio liberado, apenas pelo ácido.</p>
      <p><b>BPG.</b> O 2,3-bisfosfoglicerato se liga à cavidade central da hemoglobina no estado T, entre as cadeias β, e a mantém ali. Sem BPG, a P<sub>50</sub> da hemoglobina é de cerca de ${M.STRIPPED} torr, forte demais para entregar qualquer coisa. As hemácias produzem mais BPG em grandes altitudes, deslocando a curva ainda mais para a direita.</p>
      <p>A <b>hemoglobina fetal</b> tem cadeias γ no lugar das β. Elas ligam o BPG com menos eficiência, de modo que a P<sub>50</sub> do sangue fetal é de cerca de ${M.FETAL} torr contra ${O.hbP50} da mãe: a ${O.tissue} torr, a hemoglobina fetal estaria ${pc(fetT)} cheia onde a da mãe está ${pc(hbT)}, e o oxigênio passa pela placenta da mãe para o feto.</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "A curva se desloca para a direita",
  },
  {
    kicker: '2.6', title: "Quando a ligação dá errado", sub: "monóxido de carbono e anemia falciforme",
    body: `
      <p class="lede">Como a função da hemoglobina depende de dois estados e de um heme, pequenas mudanças em qualquer um deles causam grandes danos.</p>
      <p>O <b>monóxido de carbono</b> se liga ao ferro do heme cerca de ${M.CO_X} vezes mais fortemente que o O<sub>2</sub>. Um heme ligado a CO empurra o restante do tetrâmero para o estado R, de modo que os outros hemes retêm seu oxigênio. A hemoglobina com CO transporta menos oxigênio e também libera menos do que transporta: sua curva se desloca para a esquerda e perde a forma de S.</p>
      <p>A <b>anemia falciforme</b> vem de uma única mudança na cadeia β: o resíduo ${M.HB.sickle}, glutamato (carregado), passa a ser valina (apolar). Na desoxi-hemoglobina, a valina forma uma região hidrofóbica pegajosa que se encaixa em uma cavidade de uma molécula vizinha. As moléculas se unem em fibras longas que dobram as hemácias em foices rígidas, que bloqueiam vasos pequenos e são destruídas precocemente.</p>
      <p>Portadores com uma cópia do alelo (traço falciforme) são em grande parte saudáveis e resistem à malária grave, e é por isso que o alelo é comum onde há malária.</p>
      <p>Os dois casos mostram um tema deste capítulo: a função de uma proteína vem de sua forma e das maneiras pelas quais essa forma pode mudar.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "Os dois dímeros da hemoglobina",
  },
];

export const PLATES = {
  hyper: { text: "A fração de sítios ocupados conforme a concentração de ligante aumenta: uma hipérbole que nunca chega a 1.", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd: onde a curva cruza o ponto de meia ocupação. Kd menor, ligação mais forte.", facts: () => [["Kd (hipotético)", `${K} µM`]] },
  proteins: { text: "Dez moléculas da proteína. A cada instante, uma fração θ delas tem um ligante no sítio.", facts: s => [['filled', `${Math.round(M.theta(M.kdL(s.c), K) * 10)} de 10`]] },
  ligand: { text: "O ligante, indo e vindo. A ligação é reversível: a mesma molécula não permanece ligada.", facts: () => [] },
  mb: { text: "Mioglobina: alta afinidade, hiperbólica. Quase cheia em qualquer pressão de oxigênio do corpo.", facts: () => [['P50', `${O.mbP50} torr`], ["θ a 30 torr", pc(mbT)]] },
  hb: { text: "Hemoglobina: afinidade menor, sigmoide. Cheia nos pulmões, cerca de metade cheia nos tecidos.", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["θ a 30 torr", pc(hbT)]] },
  sites: { text: "As duas pressões que importam: pulmões ricos em oxigênio e tecidos pobres em oxigênio.", facts: () => [['lungs', `${O.lungs} torr`], ["tecido em repouso", `${O.tissue} torr`], ["músculo em esforço", `${O.exercise} torr`]] },
  delivered: { text: "O oxigênio que a hemoglobina descarrega em uma viagem: seu θ nos pulmões menos seu θ nos tecidos.", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "Um dímero αβ. Na passagem de T para R, ele gira cerca de 15° em relação ao outro dímero.", facts: s => [["O₂ ligado", `${M.bound(s.c)} de 4`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "O outro dímero αβ. Na hemoglobina falciforme, cada cadeia β tem valina no lugar do glutamato na posição 6.", facts: () => [["cadeia α", `${M.HB.alpha} residues`], ["cadeia β", `${M.HB.beta} residues`]] },
  oxygen: { text: "Cada O₂ se liga a um ferro do heme, que continua Fe²⁺. Cada um ligado facilita o seguinte.", facts: s => [["ligado agora", `${M.bound(s.c)}`]] },
  hillMb: { text: "Mioglobina em um gráfico de Hill: inclinação 1.", facts: () => [['nH', '1']] },
  hillHb: { text: "Hemoglobina em um gráfico de Hill: inclinação nH, cruzando o zero em log P50.", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "Hemoglobina no sangue arterial, pH 7.4.", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "A mesma hemoglobina conforme o pH cai. O H⁺ estabiliza o estado T, e a curva desliza para a direita.", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["θ a 30 torr", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "Hemoglobina fetal (α₂γ₂): liga o BPG fracamente, e por isso retém o oxigênio com mais força que a da mãe.", facts: () => [['P50', `cerca de ${M.FETAL} torr`]] },
  tissueLine: { text: "Tecido em repouso, onde o deslocamento mais importa.", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
