// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const G = M.GLU, P = M.PHASES, g1 = P[0], sp = P[1], g2 = P[2], mp = P[3];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Comunicação celular e ciclo celular", sub: "sinais e a divisão que eles desencadeiam",
    body: `
      <p class="lede">As células conversam entre si por meio de moléculas. Um sinal chega, um receptor o captura e uma cadeia de proteínas dentro da célula o transmite até que algo mude: um gene é ativado, uma enzima começa a trabalhar, a célula se divide.</p>
      <p>À direita, uma molécula de epinefrina se liga a um receptor em uma célula do fígado. Lá dentro, cada proteína ativa várias da etapa seguinte, de modo que um sinal na superfície termina em milhares de enzimas ativas quebrando glicogênio.</p>
      <p>Este capítulo acompanha esses sinais: até onde eles chegam, como um receptor os transforma em resposta, o que acontece quando uma via está quebrada e como o feedback mantém o corpo estável. Depois passa à resposta mais importante para o crescimento e a reparação, o ciclo celular, e aos sinais e pontos de checagem que o controlam. Quando esses controles falham, o resultado é o câncer.</p>`,
    cam: { target: [ST.path - 0.6, 0.6, 0], az: 18, el: 12, dist: 38 }, lit: 'targets', look: {}, scene: 'path',
    fig: "Um sinal, várias respostas",
  },
  {
    kicker: '4.1', title: "Comunicação celular", sub: "por contato, localmente e à distância",
    body: `
      <p class="lede">Um sinal é uma molécula (um <b>ligante</b>) que uma célula libera e outra detecta. A distância que ele precisa percorrer divide a sinalização em três tipos.</p>
      <p><b>Contato direto.</b> Células animais unidas por <b>junções comunicantes</b> e células vegetais unidas por <b>plasmodesmos</b> compartilham o citoplasma: íons e pequenas moléculas passam diretamente. As células também podem sinalizar por contato, quando uma proteína na superfície de uma célula se liga a um receptor na superfície de outra. Uma célula imunitária que apresenta um antígeno ativa um linfócito T auxiliar dessa forma.</p>
      <p><b>Sinalização local.</b> Uma célula secreta um regulador local que se difunde até células vizinhas (sinalização parácrina). Os fatores de crescimento atuam assim, e os morfógenos em um embrião informam às células onde elas estão. Em uma sinapse, um neurônio libera neurotransmissor por uma fenda estreita sobre um único alvo. As bactérias também liberam sinais: quando há células suficientes, o sinal atinge um limiar e a população responde em conjunto (<b>quorum sensing</b>).</p>
      <p><b>Sinalização a longa distância.</b> Células endócrinas liberam <b>hormônios</b> no sangue, que os leva por todo o corpo: insulina, hormônio do crescimento humano, hormônios da tireoide, testosterona e estrogênio. As plantas enviam hormônios pelos tecidos vasculares ou, como o etileno, pelo ar.</p>
      <p>Um sinal chega a muitas células, mas só respondem as que têm o <b>receptor</b> correspondente. Na figura, o hormônio passa pela célula sem receptor e age naquela que o tem.</p>`,
    cam: { target: [ST.comm, -0.4, 0], az: 0, el: 5, dist: 46 }, lit: 'local', look: {}, scene: 'comm',
    fig: "Três distâncias",
  },
  {
    kicker: '4.2', title: "Introdução à transdução de sinal", sub: "recepção, transdução, resposta",
    body: `
      <p class="lede">Toda via de sinalização tem três etapas. <b>Recepção</b>: o ligante se liga ao receptor. <b>Transdução</b>: o receptor muda de forma e passa o sinal por uma série de moléculas. <b>Resposta</b>: a célula faz algo.</p>
      <p>Um receptor é uma proteína cujo sítio de ligação se encaixa na forma e nas cargas do ligante, como o sítio ativo de uma enzima se encaixa no substrato. Por isso um sinal age apenas em células que têm o seu receptor, e por isso uma molécula de forma parecida pode bloqueá-lo ou imitá-lo.</p>
      <p>A posição do receptor depende do ligante:</p>
      <table class="data">
        <tr><th>ligante</th><th>exemplos</th><th>receptor</th></tr>
        <tr><td>polar ou grande</td><td>epinefrina, insulina, a maioria dos peptídeos</td><td>na membrana plasmática, com o sítio de ligação voltado para fora</td></tr>
        <tr><td>pequeno, apolar</td><td>hormônios esteroides (testosterona, estrogênio), hormônio da tireoide</td><td>no citoplasma ou no núcleo</td></tr>
      </table>
      <p>À esquerda, um ligante solúvel em água não consegue atravessar a bicamada; ele se liga a um receptor de membrana, cuja mudança de forma chega a uma proteína de relé no interior. À direita, um esteroide se difunde pela bicamada, liga-se a um receptor no citoplasma, e o par entra no núcleo como um <b>fator de transcrição</b> que ativa um gene.</p>
      <p>As respostas incluem mudanças na expressão gênica, na atividade enzimática, no citoesqueleto, na divisão celular e na morte celular. Muitas vias chegam lá por <b>modificação de proteínas</b>, mais comumente a adição de grupos fosfato, uma proteína após a outra.</p>`,
    cam: { target: [ST.recv, 0.5, 0], az: 12, el: 10, dist: 33 }, lit: 'receptor', look: {}, scene: 'recv',
    fig: "Dois lugares para um receptor",
  },
  {
    kicker: '4.3', title: "Vias de transdução de sinal", sub: "segundos mensageiros, quinases e amplificação",
    body: `
      <p class="lede">A epinefrina (adrenalina) manda uma célula do fígado liberar glicose. Ela nunca entra na célula; uma cadeia de proteínas leva a mensagem para dentro.</p>
      <p>A epinefrina se liga a um <b>receptor acoplado à proteína G</b> (GPCR), que atravessa a membrana sete vezes. O receptor muda de forma e ativa uma <b>proteína G</b>, que troca GDP por GTP e ativa a enzima <b>adenilil ciclase</b>. Essa enzima transforma ATP em AMP cíclico (<b>AMPc</b>), um <b>segundo mensageiro</b>: pequeno, rápido de produzir e que se difunde pelo citoplasma. (Ca<sup>2+</sup> e IP<sub>3</sub> são segundos mensageiros em outras vias.)</p>
      <p>O AMPc ativa a <b>proteína quinase A</b>. Uma <b>quinase</b> transfere um grupo fosfato do ATP para outra proteína, mudando sua forma e sua atividade. Uma quinase fosforila outra quinase, uma <b>cascata de fosforilação</b>, até que a última ativa a glicogênio fosforilase, que libera glicose do glicogênio. As <b>fosfatases</b> removem os fosfatos, de modo que a via se desliga quando o sinal cessa.</p>
      <p><b>Amplificação.</b> Cada etapa ativa muitas cópias da seguinte. Com estes números para cada etapa:</p>
      <table class="data">
        <tr><th>uma molécula de epinefrina gera</th><th>moléculas</th></tr>
        ${M.AMP_STEPS.map(([w, n]) => `<tr><td>${w}</td><td>${big(n)}</td></tr>`).join('')}
      </table>
      <p>Os ganhos se multiplicam: ${tex.inline(String.raw`${M.AMP.gPerR}\times${M.AMP.campPerAC}\times${M.AMP.pkaPerCamp}\times${M.AMP.phkPerPKA}\times${M.AMP.phPerPhk}\times${M.AMP.g1pPerPh} = ${M.AMP_TOTAL / 10 ** Math.floor(Math.log10(M.AMP_TOTAL))}\times10^{${Math.floor(Math.log10(M.AMP_TOTAL))}}`)}. Uma cascata de várias etapas também oferece mais pontos de regulação do sinal e permite que um sinal se ramifique em várias respostas.</p>
      <p>Outros receptores funcionam de forma diferente. Um <b>receptor tirosina quinase</b> forma pares quando o ligante se liga e se fosforila, iniciando várias vias ao mesmo tempo. Um <b>canal iônico dependente de ligante</b> se abre para deixar os íons passarem.</p>`,
    cam: { target: [ST.path - 0.6, 0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'camp', look: {}, scene: 'path',
    fig: "A cascata da epinefrina",
  },
  {
    kicker: '4.3', title: "Alterações nas vias de transdução de sinal", sub: "mutações, fármacos e toxinas",
    body: `
      <p class="lede">Uma resposta é tão boa quanto cada elo da sua via. Mude qualquer componente, por mutação ou por uma substância química, e a resposta muda junto.</p>
      <p>À direita, três cópias de uma mesma via recebem o mesmo pulso de ligante (traço cinza):</p>
      <table class="data">
        <tr><th>via</th><th>o que mudou</th><th>resposta</th></tr>
        <tr><td>normal</td><td>nada</td><td>ativa enquanto o ligante está ligado, desligada depois</td></tr>
        <tr><td>receptor bloqueado</td><td>um antagonista ocupa o sítio de ligação</td><td>nenhuma, por mais ligante que haja</td></tr>
        <tr><td>relé sempre ativo</td><td>uma mutação mantém o relé ativo</td><td>sempre ativa, com ou sem ligante</td></tr>
      </table>
      <p><b>Mutações.</b> Uma mudança no domínio de ligação do receptor pode impedi-lo de se ligar ao ligante; uma mudança em outro ponto pode deixá-lo sinalizando sem nenhum ligante. Uma proteína de relé que não consegue mais se desligar continua mandando a célula se dividir; proteínas Ras mutadas desse tipo são encontradas em muitos cânceres.</p>
      <p><b>Substâncias químicas.</b> Um <b>antagonista</b> se liga a um receptor sem ativá-lo: os betabloqueadores ocupam os receptores de epinefrina no coração e reduzem a pressão arterial, e os anti-histamínicos bloqueiam os receptores de histamina. Um <b>agonista</b> imita o ligante. A toxina da cólera altera uma proteína G nas células do intestino de modo que ela fica ativa; o AMPc permanece alto, as células bombeiam Cl<sup>−</sup> para fora e a água o segue, causando diarreia grave.</p>
      <p>As doenças seguem a mesma lógica: no diabetes tipo 2, as células-alvo respondem pouco à insulina, então o sinal é enviado, mas a resposta fica aquém do necessário.</p>`,
    cam: { target: [ST.change, 0.6, 0], az: 0, el: 5, dist: 43 }, lit: 'stuck', look: {}, scene: 'change',
    fig: "Uma via, três modos",
  },
  {
    kicker: '4.4', title: "Retroalimentação negativa", sub: "uma mudança desencadeia a própria correção",
    body: `      <p class="lede">No <b>feedback negativo</b> a resposta se opõe à mudança que a causou e leva o sistema de volta ao seu <b>ponto de equilíbrio</b>. É assim que o corpo mantém a glicose no sangue, a temperatura e o equilíbrio hídrico quase constantes: a <b>homeostase</b>.</p>
      <p>Depois de uma refeição, a glicose no sangue sobe. As células β do pâncreas detectam isso e liberam <b>insulina</b>. A insulina sinaliza às células do fígado, dos músculos e do tecido adiposo que absorvam glicose, e ao fígado que a armazene como glicogênio, e a glicose volta a cair. Quando a glicose cai abaixo do ponto de equilíbrio, as células α liberam <b>glucagon</b>, o fígado degrada o glicogênio e a glicose sobe de novo.</p>
      <table class="data">
        <tr><th>minutos após a refeição</th>${M.GLU_ROWS.map(r => `<td>${r[0]}</td>`).join('')}</tr>
        <tr><th>glicose (mg/dL)</th>${M.GLU_ROWS.map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><th>insulina (µU/mL)</th>${M.GLU_ROWS.map(r => `<td>${r[2]}</td>`).join('')}</tr>
      </table>
      <p>A glicose atinge o pico cerca de ${Math.round(M.GLU_PEAK_T)} minutos após a refeição e volta a ficar próxima de ${G.set} mg/dL em ${G.ts[4]} minutos. A insulina sobe com a glicose e cai quando a glicose volta ao normal: a correção se desliga sozinha.</p>
      <p><b>Quando o ciclo falha.</b> No diabetes tipo 1, as células β são destruídas e não se produz insulina (curva cinza): a glicose começa alta e continua alta. Na doença de Graves, anticorpos estimulam a tireoide como faria o seu próprio hormônio regulador; a tireoide produz cada vez mais hormônio, que já não desliga o seu estímulo.</p>`,
    cam: { target: [ST.neg + 0.4, 0, 0], az: 0, el: 3, dist: 33 }, lit: 'glucose', look: {}, scene: 'neg',
    fig: "Glicose no sangue após uma refeição",
  },
  {
    kicker: '4.4', title: "Retroalimentação positiva", sub: "uma mudança que se amplifica sozinha",
    body: `      <p class="lede">No <b>feedback positivo</b> a resposta amplifica a mudança que a causou e afasta o sistema ainda mais do ponto de partida. Ele é usado em eventos que precisam ser concluídos rapidamente, e algo fora do ciclo precisa encerrá-lo.</p>
      <p><b>Trabalho de parto.</b> A cabeça do bebê distende o colo do útero. Os nervos sinalizam ao cérebro, e a hipófise posterior libera <b>ocitocina</b>. A ocitocina faz o útero se contrair com mais força, o que distende mais o colo do útero, o que libera mais ocitocina. Na figura, cada contração é ${M.POS.gain} vez(es) a anterior. O nascimento elimina o estiramento, e o ciclo para.</p>
      <p><b>Lactação.</b> A sucção do bebê desencadeia hormônios que liberam o leite, então ele suga mais; o desmame encerra o processo. <b>Amadurecimento de frutos.</b> A fruta que amadurece produz o gás etileno, que acelera o amadurecimento nela mesma e nas vizinhas. <b>Coagulação do sangue.</b> As plaquetas em uma ferida liberam substâncias que atraem mais plaquetas, até a ferida ser selada.</p>
      <table class="data">
        <tr><th></th><th>feedback negativo</th><th>feedback positivo</th></tr>
        <tr><td>a resposta</td><td>se opõe à mudança</td><td>reforça a mudança</td></tr>
        <tr><td>o resultado</td><td>estabilidade em torno de um ponto de equilíbrio</td><td>uma mudança rápida e completa</td></tr>
        <tr><td>exemplos</td><td>glicose no sangue, temperatura corporal</td><td>trabalho de parto, lactação, amadurecimento</td></tr>
      </table>`,
    cam: { target: [ST.pos + 2.0, 2.3, 0], az: 0, el: 3, dist: 37 }, lit: 'loop', look: {}, scene: 'pos',
    fig: "Estiramento, ocitocina, contração",
  },
  {
    kicker: '4.5', title: "O ciclo celular", sub: "interfase, depois divisão",
    body: `      <p class="lede">O <b>ciclo celular</b> é a vida de uma célula, de uma divisão até a seguinte. A maior parte dele é a <b>interfase</b>, quando a célula cresce e copia o seu DNA; uma <b>fase M</b> curta a divide.</p>
      <table class="data">
        <tr><th>fase</th><th>o que acontece</th><th>horas</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${p.what}</td><td>${p.h}</td></tr>`).join('')}
      </table>
      <p>Em uma célula humana em cultura, o ciclo todo dura cerca de ${M.CYCLE_H} horas, ${g1.h + sp.h + g2.h} delas de interfase. No gráfico, o DNA por célula dobra de 2C para 4C durante a S, permanece em 4C na G<sub>2</sub> e na mitose, e cai pela metade quando uma célula se torna duas.</p>
      <p>Depois da S, cada um dos ${M.HUMAN.n2} cromossomos de uma célula humana é formado por duas <b>cromátides-irmãs</b> idênticas unidas no centrômero: ${M.HUMAN.n2} cromossomos, ${2 * M.HUMAN.n2} cromátides. A mitose dá uma de cada par a cada célula-filha, então ambas ficam com ${M.HUMAN.n2} e são geneticamente idênticas à célula original. A mitose constrói um corpo em crescimento, repara tecidos e é a forma como muitos organismos se reproduzem assexuadamente.</p>
      <p><b>G<sub>0</sub>.</b> Uma célula que se especializa muitas vezes sai do ciclo e para de se dividir. A maioria das células nervosas e musculares maduras permanece em G<sub>0</sub>; as células do fígado podem voltar ao ciclo quando o fígado é lesionado.</p>
      <p><b>Calculando o tempo a partir de uma amostra.</b> Em uma amostra de células em divisão, a fração de células em cada fase é a fração do ciclo gasta nela. Se ${M.MI.inM} de ${M.MI.cells} células estão em mitose, a M dura ${M.MI.inM}/${M.MI.cells} × ${M.CYCLE_H} h = ${f(M.MI.inM / M.MI.cells * M.CYCLE_H)} h.</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 3, dist: 37 }, lit: 's', look: {}, scene: 'cycle',
    fig: "O ciclo e o DNA por célula",
  },
  {
    kicker: '4.5', title: "Mitose", sub: "replicar, alinhar, separar",
    body: `      <p class="lede">A mitose reparte uma cópia completa do genoma para cada célula-filha. Ela segue uma ordem: os cromossomos já <b>replicados</b> na S se condensam, <b>alinham-se</b> no meio da célula e <b>separam-se</b> para extremidades opostas.</p>
      <p>A célula à direita tem 2<i>n</i> = ${M.MIT.n2}: dois pares de homólogos, em vermelho os de um dos pais e em azul os do outro. É um processo contínuo; os nomes usuais marcam as suas etapas.</p>
      <p><b>Prófase.</b> A cromatina se condensa em cromossomos compactos, cada um com duas cromátides-irmãs. O envoltório nuclear se desfaz, e os dois centrossomos se afastam, formando entre eles o <b>fuso</b> de microtúbulos.</p>
      <p><b>Metáfase.</b> Microtúbulos de polos opostos se ligam ao centrômero de cada cromossomo, um a cada cromátide-irmã, e os cromossomos se alinham na <b>placa metafásica</b>.</p>
      <p><b>Anáfase.</b> As cromátides-irmãs se separam e são puxadas para polos opostos. Cada cromátide agora é um cromossomo por si só: por um instante a célula tem ${2 * M.MIT.n2}.</p>
      <p><b>Telófase e citocinese.</b> Um envoltório nuclear se forma ao redor de cada conjunto, e os cromossomos se descondensam. A <b>citocinese</b> divide o citoplasma: uma célula animal se estrangula em duas por um sulco de clivagem; uma célula vegetal constrói uma placa celular no meio.</p>
      <table class="data">
        <tr><th></th><th>cromossomos</th><th>cromátides (moléculas de DNA)</th></tr>
        <tr><td>G<sub>1</sub></td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
        <tr><td>G<sub>2</sub> até a metáfase</td><td>${M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>anáfase</td><td>${2 * M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>cada célula-filha</td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
      </table>
      <p>A prova do AP pede a ordem desses eventos (replicação, alinhamento, separação) e o que cada um realiza, não os nomes das fases.</p>`,
    cam: { target: [ST.mitosis, 0.4, 0], az: 0, el: 3, dist: 28 }, lit: 'chromosomes', look: {}, scene: 'mitosis',
    fig: "Mitose, 2n = 4",
  },
  {
    kicker: '4.6', title: "Regulação do ciclo celular", sub: "pontos de checagem, ciclinas e CDKs",
    body: `      <p class="lede">Uma célula só se divide quando deve. Nos <b>pontos de checagem</b>, o ciclo para até que as condições estejam adequadas.</p>
      <table class="data">
        <tr><th>ponto de checagem</th><th>pergunta</th></tr>
        ${M.CHECKS.map(k => `<tr><td>${k.name}</td><td>${k.asks}</td></tr>`).join('')}
      </table>
      <p>Uma célula que não passa no ponto de checagem de G<sub>1</sub> não entra na S; ela pode entrar em G<sub>0</sub>. Uma célula que não passa no ponto de checagem da M fica retida na metáfase, de modo que nenhum cromossomo se perde.</p>
      <p><b>Ciclinas e CDKs.</b> Uma <b>quinase dependente de ciclina</b> (CDK) está presente durante todo o ciclo, mas só fica ativa quando ligada a uma <b>ciclina</b>. A ciclina é produzida de forma contínua durante a interfase (curva vermelha) e destruída na mitose. Quando há ciclina suficiente acumulada, os complexos ciclina–CDK fosforilam as proteínas que levam a célula à etapa seguinte. O complexo que desencadeia a mitose é o <b>MPF</b> (azul). Quando a ciclina é destruída na anáfase, o MPF se desativa e a célula pode terminar de se dividir.</p>
      <p>Sinais externos atuam aqui. Um <b>fator de crescimento</b>, como o fator de crescimento derivado de plaquetas em uma ferida, liga-se a um receptor e inicia uma via que aumenta os níveis de ciclina e empurra a célula além do ponto de checagem de G<sub>1</sub>.</p>`,
    cam: { target: [ST.reg, 0.6, 0], az: 0, el: 3, dist: 37 }, lit: 'cyclin', look: {}, scene: 'reg',
    fig: "Ciclina, CDK e MPF ao longo de dois ciclos",
  },
  {
    kicker: '4.6', title: "Câncer e apoptose", sub: "quando os controles falham",
    body: `      <p class="lede">A perturbação do ciclo celular pode terminar de duas maneiras: uma célula que se divide quando não deveria, ou uma célula que é levada a morrer.</p>
      <p><b>Câncer</b> é a divisão celular descontrolada, causada por mutações nos genes que regulam o ciclo. Células normais em uma placa param de se dividir quando se tocam (<b>inibição por contato</b>, ou inibição dependente da densidade) e só se dividem quando presas a uma superfície (<b>dependência de ancoragem</b>). As células cancerosas ignoram ambas e se acumulam em um tumor.</p>
      <p>Dois tipos de gene estão envolvidos. Os <b>proto-oncogenes</b> codificam proteínas que promovem a divisão, como receptores de fatores de crescimento e proteínas de transmissão de sinal; uma mutação que torna um deles hiperativo, um <b>oncogene</b>, funciona como um acelerador pressionado até o fundo. Os <b>genes supressores de tumor</b> codificam os freios. O mais conhecido, o <b>p53</b>, para o ciclo quando o DNA está danificado e, se o dano não puder ser reparado, inicia a apoptose. O câncer geralmente exige várias dessas mutações em uma mesma linhagem celular.</p>
      <p><b>Apoptose</b> é a morte celular programada. A célula encolhe, seu DNA é cortado e ela se fragmenta em pedaços envoltos por membrana, que outras células engolfam, sem derramar o conteúdo no tecido. Ela elimina células danificadas e molda o corpo: em um embrião humano, remove o tecido entre os dedos.</p>
      <p><b>Duplicação.</b> Uma cultura de células cancerosas que dobra a cada ${M.GROW.td} horas, começando com ${big(M.GROW.n0)} células:</p>
      <table class="data">
        <tr><th>horas</th>${M.GROW.hours.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>células</th>${M.GROW.hours.map(h => `<td>${big(M.cancerCount(h))}</td>`).join('')}</tr>
      </table>
      <p>${tex.inline(String.raw`N = N_0 \cdot 2^{t/T_d}`)}: após ${M.GROW.hours[4]} h, ${M.GROW.hours[4] / M.GROW.td} duplicações, ${big(M.cancerCount(M.GROW.hours[4]) / M.GROW.n0)} vezes o número de células.</p>`,
    cam: { target: [ST.cancer, 0.4, 0], az: 16, el: 34, dist: 24 }, lit: 'clone', look: {}, scene: 'cancer',
    fig: "Um tumor e uma célula que morre",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const on = x => x > 0.5 ? 'on' : 'off';
export const PLATES = {
  contact: { text: "As junções comunicantes são canais proteicos que ligam o citoplasma de duas células animais; os plasmodesmos fazem o mesmo entre células vegetais. Íons e pequenas moléculas passam diretamente por eles.", facts: () => [['distance', "células adjacentes"], ['example', "células do músculo cardíaco se contraindo juntas"]] },
  touch: { text: "Sinalização por contato, sem canal: uma molécula na superfície de uma célula se liga a um receptor na outra. Uma célula apresentadora de antígeno ativa um linfócito T auxiliar dessa forma.", facts: () => [['distance', "células em contato"], ['example', "células imunitárias"]] },
  local: { text: "Uma célula secreta um regulador local que se difunde até células vizinhas que têm receptores para ele. Logo ele é captado ou degradado, então age só por perto.", facts: () => [['distance', 'micrometres'], ['examples', "fatores de crescimento, neurotransmissores, morfógenos"]] },
  endocrine: { text: "Uma célula endócrina libera um hormônio no sangue, que o leva a todo lugar; só respondem as células que têm o receptor dele.", facts: () => [['distance', "o corpo inteiro"], ['examples', "insulina, hormônio do crescimento, hormônios da tireoide, testosterona, estrogênio"]] },
  membrane: { text: "A bicamada de fosfolipídios: cabeças polares para fora, caudas apolares por dentro. Moléculas sinalizadoras polares e grandes não a atravessam, por isso seus receptores ficam nela.", facts: () => [] },
  receptor: { text: "Um receptor de membrana liga seu ligante fora da célula e muda de forma. A mudança chega ao interior, onde ativa a primeira proteína de transmissão.", facts: s => [["ligante ligado", on(M.recvBound(M.local(s, M.RECV)))], ['relay', on(M.recvBound(M.local(s, M.RECV)))]] },
  ligand: { text: "A molécula sinalizadora. Sua forma e suas cargas se encaixam no sítio de ligação do receptor, como um substrato se encaixa em uma enzima. Ela se liga de forma reversível e depois sai.", facts: s => [['bound', on(M.recvBound(M.local(s, M.RECV)))]] },
  steroid: { text: "Um hormônio esteroide é pequeno e apolar, então se difunde pela bicamada. A testosterona e o estrogênio agem assim.", facts: () => [['receptor', "dentro da célula"]] },
  intracellular: { text: "Um receptor intracelular liga seu hormônio no citoplasma ou no núcleo. Juntos, atuam como fator de transcrição, ligando ou desligando genes.", facts: () => [['response', "uma mudança na expressão gênica"]] },
  dna: { text: "O complexo hormônio–receptor se liga ao DNA perto de um gene e aumenta sua transcrição: mais mRNA (vermelho) e, depois, mais da proteína.", facts: () => [] },
  pmem: { text: "A membrana plasmática de uma célula do fígado, com o receptor, a proteína G e a adenilil ciclase nela ou em sua face interna.", facts: () => [] },
  gpcr: { text: "Um receptor acoplado à proteína G: uma proteína que atravessa a membrana sete vezes. Ao ligar a epinefrina, ela muda de forma e ativa uma proteína G no interior.", facts: s => [["ligante ligado", on(M.smooth(M.local(s, M.PATH), ...M.PATH.bind) * M.pathOn(M.local(s, M.PATH)))]] },
  epi: { text: "A epinefrina, o primeiro mensageiro. Ela é polar, então fica fora da célula e age por meio de seu receptor.", facts: () => [["produzida por", "as glândulas suprarrenais"], ["efeito no fígado", "liberam glicose"]] },
  gprotein: { text: "Uma proteína G: ativada quando libera GDP e liga GTP, desativada quando hidrolisa o GTP. Sua subunidade α desliza pela membrana até a adenilil ciclase.", facts: s => { const t = M.local(s, M.PATH); return [['state', M.smooth(t, ...M.PATH.gprot) * M.pathOn(t) > 0.5 ? "ativa (GTP)" : "inativa (GDP)"]]; } },
  ac: { text: "A adenilil ciclase, uma enzima da membrana. Ativada pela proteína G, ela converte ATP em muitas moléculas de AMPc.", facts: () => [['makes', "AMPc a partir de ATP"], [`AMPc por enzima (modelo)`, `${M.AMP.campPerAC}`]] },
  camp: { text: "O AMP cíclico, um segundo mensageiro: pequeno, produzido rápido e em grande quantidade, ele se difunde pelo citoplasma e ativa a proteína quinase A. Uma enzima, a fosfodiesterase, o degrada quando o sinal cessa.", facts: s => [['level', `${Math.round(100 * M.campOn(M.local(s, M.PATH)))}% do pico`]] },
  k1: { text: "A proteína quinase A, liberada pelo AMPc. Uma quinase transfere um grupo fosfato do ATP para outra proteína, ativando-a.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 0) * 1)} de 1`]] },
  k2: { text: "As quinases seguintes, cada uma fosforilada (esfera preta) pela anterior. Na figura, cada quinase ativa três.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 1) * 3)} de 3`]] },
  k3: { text: "Terceiro nível: nove quinases a partir de uma no topo. As fosfatases removem os fosfatos, então a cascata é reiniciada quando o sinal termina.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 2) * 9)} de 9`]] },
  targets: { text: "Os alvos: a glicogênio fosforilase, que corta unidades de glicose do glicogênio. Um sinal na superfície, muitas enzimas trabalhando: amplificação.", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 3) * 27)} de 27`], ["ganho na figura", '3 × 3 × 3 = 27']] },
  normal: { text: "A via em funcionamento: a transmissão fica ativa só enquanto o ligante está ligado, e a resposta acompanha o sinal, subindo e descendo.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', on(M.ligandIn(M.local(s, M.CHANGE)))]] },
  blocked: { text: "Um antagonista ocupa o sítio de ligação. O ligante não consegue se ligar, então não há resposta, como quando um betabloqueador ocupa o receptor da epinefrina.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'off']] },
  stuck: { text: "Uma transmissão mutante que não consegue se desligar. A resposta fica sempre ativa, com ou sem sinal. Proteínas Ras mutantes fazem isso em muitos cânceres.", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'on']] },
  range: { text: `A faixa normal de glicose no sangue em jejum, de cerca de ${G.lo} a ${G.hi} mg/dL, com o ponto de equilíbrio em ${G.set} mg/dL.`, facts: () => [["valor de referência", `${G.set} mg/dL`]] },
  glucose: { text: "A glicose no sangue após uma refeição: ela sobe com a absorção do açúcar e depois a insulina a traz de volta ao ponto de equilíbrio. Retroalimentação negativa.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['glucose', `${Math.round(M.glucose(t))} mg/dL`]]; } },
  insulin: { text: "A insulina, produzida pelas células β do pâncreas. Ela aumenta quando a glicose sobe e manda as células do fígado, dos músculos e do tecido adiposo captarem glicose; diminui quando a glicose volta ao normal.", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['insulin', `${Math.round(M.insulin(t))} µU/mL`]]; } },
  diabetes: { text: "Sem insulina (diabetes tipo 1), nada manda as células captarem glicose: ela começa alta, sobe após a refeição e continua alta.", facts: s => { const t = M.gluT(s); return [['glucose', `${Math.round(M.diabetic(t))} mg/dL`]]; } },
  loop: { text: "Uma alça de retroalimentação positiva: cada etapa impulsiona a seguinte com mais força, então o sinal cresce a cada volta, até o nascimento interromper a alça.", facts: s => { const t = M.posT(s); return t < M.POS.n * M.POS.per ? [['contraction', `${M.pulseNo(t)} of ${M.POS.n}`], ['strength', `${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × a primeira`]] : [['loop', "interrompido: nascimento"]]; } },
  contractions: { text: `Contrações do útero, cada uma ${M.POS.gain} vezes mais forte que a anterior na figura.`, facts: s => [['now', `${f(M.contraction(M.posT(s)), 2)}`]] },
  oxytocin: { text: "A ocitocina, liberada pela neuro-hipófise quando o colo do útero é distendido. Ela fortalece as contrações, que distendem ainda mais o colo do útero.", facts: s => [['level', f(M.oxy(M.posT(s)), 2)]] },
  g1: { text: `G1: a célula cresce, produz proteínas e organelas e realiza sua função. Cerca de ${g1.h} h aqui. O ponto de checagem de G1, no fim da fase, decide se a célula se divide.`, facts: () => [['DNA', '2C']] },
  s: { text: `S: cada cromossomo é replicado, então o DNA por célula dobra de 2C para 4C. Cerca de ${sp.h} h aqui.`, facts: s => { const h = M.cycleH(s); return [["DNA agora", `${f(M.dnaC(h), 2)}C`]]; } },
  g2: { text: `G2: mais crescimento e as proteínas necessárias para a divisão. Cerca de ${g2.h} h. O DNA permanece em 4C.`, facts: () => [['DNA', '4C']] },
  m: { text: `M: a mitose divide o núcleo e a citocinese divide o citoplasma. Cerca de ${mp.h} h, a fase mais curta.`, facts: () => [['DNA', "4C, depois 2C em cada célula-filha"]] },
  g0: { text: "G0: um estado sem divisão, fora do ciclo. A maioria das células nervosas e musculares maduras está aqui; algumas células, como as do fígado, voltam a G1 quando recebem um sinal.", facts: () => [] },
  hand: { text: "Uma célula percorrendo o seu ciclo.", facts: s => { const h = M.cycleH(s); return [['hour', f(h % M.CYCLE_H)], ['phase', P[M.phaseAt(h)].plain]]; } },
  dnaC: { text: "DNA por célula: 2C em G1, aumentando durante S conforme o DNA é copiado, 4C em G2 e na mitose, e 2C em cada célula-filha.", facts: s => { const h = M.cycleH(s); return [['hour', f(h)], ['DNA', `${f(M.dnaC(h), 2)}C`]]; } },
  cellm: { text: "A membrana plasmática. Em uma célula animal, um anel de filamentos de actina a estrangula no sulco de clivagem até ela se separar em duas células.", facts: s => [['cells', `${M.counts(M.mitT(s)).cells}`]] },
  chromosomes: { text: "Dois pares de homólogos: um cromossomo longo e um curto de cada genitor (vermelho, azul). Cada um é formado por duas cromátides-irmãs até a anáfase.", facts: s => { const c = M.counts(M.mitT(s)); return [["cromossomos na célula", `${c.chromosomes}`], ['chromatids', `${c.chromatids}`]]; } },
  spindle: { text: "Os microtúbulos crescem a partir dos dois centrossomos. Eles se prendem ao centrômero de cada cromossomo pelos dois lados, alinham os cromossomos e depois encurtam para separar as cromátides-irmãs.", facts: () => [] },
  envelope: { text: "O envelope nuclear se fragmenta no início da mitose, para que o fuso alcance os cromossomos, e se reconstitui em volta de cada conjunto no final.", facts: () => [] },
  plate: { text: "A placa metafásica: o plano a meio caminho entre os polos onde os cromossomos se alinham, com uma cromátide-irmã voltada para cada polo.", facts: () => [] },
  cyclin: { text: "A ciclina é produzida continuamente durante a interfase e destruída durante a mitose, então seu nível sobe e desce uma vez por ciclo.", facts: s => { const h = M.regH(s); return [['hour', f(h % M.CYCLE_H)], ['cyclin', f(M.cyclin(h), 2)]]; } },
  cdk: { text: "Uma quinase dependente de ciclina: seu nível permanece constante, mas ela só fica ativa quando está ligada à ciclina.", facts: () => [['level', `${M.REG.cdk} (constant)`]] },
  mpf: { text: "O MPF, o complexo ciclina–CDK que desencadeia a mitose. Ativo só quando a ciclina está alta; ele fosforila proteínas que condensam os cromossomos e desfazem o envelope nuclear.", facts: s => { const h = M.regH(s); return [['activity', f(M.mpf(h), 2)]]; } },
  checkpoints: { text: "Pontos de checagem no fim de G1, no fim de G2 e na metáfase. O ciclo só continua quando cada um é satisfeito.", facts: () => M.CHECKS.map(k => [k.name.replace(/<\/?sub>/g, ''), k.asks]) },
  tissue: { text: "As células normais formam uma única camada e param de se dividir quando tocam as vizinhas (inibição por densidade).", facts: () => [] },
  clone: { text: "Uma célula com mutações nos controles do ciclo se divide sem parar, ignorando as vizinhas, e seus descendentes se acumulam formando um tumor.", facts: s => [["células no clone", `${M.cloneSize(M.cloneT(s))}`]] },
  apoptosis: { text: "Apoptose: uma célula danificada encolhe e se fragmenta em pedaços envoltos por membrana, que as células vizinhas engolfam. Seu conteúdo nunca vaza.", facts: () => [] },
};
