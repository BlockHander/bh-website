// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "A segunda lei", sub: "máquinas térmicas, refrigeradores e Carnot",
    body: `
      <p class="lede">A primeira lei diz que a energia se conserva. Ela não diz em que sentido os processos ocorrem. Uma xícara de café quente esfria em uma sala e nunca se reaquece sozinha, embora isso conservasse a energia do mesmo modo. A <b>segunda lei da termodinâmica</b> diz em que sentido, e quanto trabalho útil qualquer processo pode fornecer.</p>
      <p>Sua consequência mais aguda diz respeito às máquinas. A fornalha de uma usina fornece ${M.ENG.QH} MW de calor. ${M.ENG.W} MW saem como trabalho; os outros ${M.ENG_QL} MW precisam ser despejados em um rio ou no ar. Nenhum projeto, por mais engenhoso, consegue evitar o descarte de uma parte: a segunda lei torna um reservatório frio tão necessário quanto um quente.</p>
      <p>Este capítulo enuncia a segunda lei para máquinas e refrigeradores, separa os processos reversíveis dos reais e encontra os limites absolutos de desempenho: as eficiências de Carnot, que dependem apenas de duas temperaturas.</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "Uma máquina térmica",
  },
  {
    kicker: '5.1', title: "Máquinas térmicas e o enunciado de Kelvin–Planck", sub: "nenhum ciclo transforma todo o seu calor em trabalho",
    body: `
      <p class="lede">Um <b>reservatório de energia térmica</b> é um corpo tão grande que retirar calor dele ou adicionar calor a ele não muda sua temperatura: a atmosfera, um lago, uma fornalha mantida em temperatura. Uma <b>máquina térmica</b> é um dispositivo que opera em ciclo entre dois deles:</p>
      <ol><li>ela recebe calor <i>Q</i><sub>H</sub> de uma fonte de alta temperatura a <i>T</i><sub>H</sub>;</li><li>transforma parte dele em trabalho <i>W</i><sub>líq,sai</sub>;</li><li>rejeita o restante, <i>Q</i><sub>L</sub>, para um sumidouro de baixa temperatura a <i>T</i><sub>L</sub>;</li><li>e repete.</li></ol>
      <p>Ao longo de um ciclo, Δ<i>U</i> = 0, então <i>W</i><sub>líq,sai</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>. A <b>eficiência térmica</b> é a fração do calor que vira trabalho:</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>Exemplo.</b> A usina: η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%, e ela rejeita <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW.</p>
      <p>Poderia uma máquina não rejeitar nada? O <b>enunciado de Kelvin–Planck</b> da segunda lei diz que não: <i>é impossível que um dispositivo que opera em ciclo receba calor de um único reservatório e produza uma quantidade líquida de trabalho.</i> Toda máquina térmica precisa rejeitar calor para um sumidouro de temperatura mais baixa, de modo que nenhuma máquina térmica tem η = 100%.</p>
      <p>Isso é um fato experimental: ninguém jamais construiu um dispositivo que o viole, e toda tentativa, um <b>moto-perpétuo de segunda espécie</b>, acaba revelando um sumidouro oculto ou um erro oculto.</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "Máquinas possíveis e impossíveis",
  },
  {
    kicker: '5.2', title: "Refrigeradores, bombas de calor e o enunciado de Clausius", sub: "levar calor morro acima exige trabalho",
    body: `
      <p class="lede">O calor flui do quente para o frio por conta própria. Movê-lo no sentido contrário exige um dispositivo e trabalho. Um <b>refrigerador</b> retira calor <i>Q</i><sub>L</sub> de um espaço frio usando o trabalho <i>W</i><sub>líq,ent</sub> e rejeita <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>líq,ent</sub> para o ambiente mais quente. Uma <b>bomba de calor</b> é a mesma máquina com o outro objetivo: entregar <i>Q</i><sub>H</sub> para aquecer uma casa.</p>
      <p>Seu desempenho é um <b>coeficiente de desempenho</b>, o que você quer sobre o que você paga:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>Ao contrário de uma eficiência, um COP pode ser, e em geral é, maior que 1.</p>
      <p><b>Exemplo.</b> Um refrigerador retira calor do compartimento de alimentos a ${M.FR.QL} W enquanto consome ${M.FR.W} W de potência elétrica. COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)}, e ele rejeita ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W para a cozinha. Usada como bomba de calor, a mesma máquina teria COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}.</p>
      <p>O <b>enunciado de Clausius</b> da segunda lei: <i>é impossível construir um dispositivo que opere em ciclo e não produza nenhum outro efeito além da transferência de calor de um corpo de temperatura mais baixa para um de temperatura mais alta.</i> Um refrigerador precisa do seu compressor. Os dois enunciados são equivalentes: um dispositivo que violasse um deles poderia ser combinado com uma máquina ou um refrigerador comum para violar o outro.</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "Um refrigerador",
  },
  {
    kicker: '5.3', title: "Processos reversíveis e irreversíveis", sub: "o ideal que nenhum processo real alcança",
    body: `
      <p class="lede">Um <b>processo reversível</b> pode ser executado ao contrário de modo que tanto o sistema quanto suas vizinhanças voltem exatamente ao ponto de partida, sem deixar vestígio em lugar nenhum. Todo processo real é <b>irreversível</b>.</p>
      <p>As causas da irreversibilidade, chamadas de <b>irreversibilidades</b>, estão por toda parte:</p>
      <ul><li>o <b>atrito</b>, que transforma trabalho em energia interna;</li><li>a <b>transferência de calor através de uma diferença finita de temperatura</b>;</li><li>a <b>expansão não resistida</b> de um gás no vácuo ou em uma pressão menor;</li><li>a <b>mistura</b> de substâncias diferentes;</li><li>a resistência elétrica, a deformação inelástica, as reações químicas.</li></ul>
      <p>O bloco da figura, de ${M.SLIDE.m} kg deslizando a ${M.SLIDE.V} m/s, para em uma distância curta: seus ${f(M.SLIDE_KE, 0)} J de energia cinética viram energia interna do bloco e do piso, que esquentam um pouco. A energia se conserva. Mas o inverso, o piso esfriando e sua energia empurrando o bloco de volta à velocidade, nunca acontece. Para restaurar o bloco, seria preciso fornecer ${f(M.SLIDE_KE, 0)} J de trabalho de fora, e o piso continuaria quente: as vizinhanças ficam alteradas.</p>
      <p>Os processos reversíveis são idealizações, aproximadas por processos muito lentos, sem atrito e movidos por diferenças infinitesimais. Eles importam porque são o melhor possível: uma máquina reversível fornece o máximo de trabalho, um compressor reversível precisa do mínimo. Um processo <b>internamente reversível</b> não tem irreversibilidades dentro do sistema; um <b>totalmente reversível</b> também não as tem nas vizinhanças.</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "Um processo que só vai em um sentido",
  },
  {
    kicker: '5.4', title: "O ciclo de Carnot", sub: "uma máquina totalmente reversível",
    body: `
      <p class="lede">A melhor máquina possível opera um ciclo de quatro processos reversíveis, proposto por Sadi Carnot em 1824. Execute-o em um conjunto êmbolo-cilindro:</p>
      <ol><li><b>1→2, expansão isotérmica reversível a <i>T</i><sub>H</sub>.</b> O cilindro fica sobre o reservatório quente; o gás se expande lentamente, permanecendo a <i>T</i><sub>H</sub>, e absorve <i>Q</i><sub>H</sub>.</li>
      <li><b>2→3, expansão adiabática reversível.</b> Sobre um isolante, o gás continua a se expandir e esfria de <i>T</i><sub>H</sub> a <i>T</i><sub>L</sub>.</li>
      <li><b>3→4, compressão isotérmica reversível a <i>T</i><sub>L</sub>.</b> Sobre o reservatório frio, o gás é comprimido e rejeita <i>Q</i><sub>L</sub>.</li>
      <li><b>4→1, compressão adiabática reversível.</b> De novo sobre um isolante, a compressão o aquece de volta a <i>T</i><sub>H</sub>.</li></ol>
      <p><b>Exemplo.</b> 1 kg de ar entre <i>T</i><sub>H</sub> = ${C.TH} K e <i>T</i><sub>L</sub> = ${C.TL} K, expandindo-se isotermicamente de ${f(C.v1, 2)} a ${f(C.v2, 2)} m³/kg. Para um gás ideal a <i>T</i> constante, <i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>), e nas adiabáticas <i>Tv</i><sup><i>k</i>−1</sup> é constante, o que faz <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>Isso é exatamente 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}. Executado ao contrário, todas as setas se invertem e ele se torna o <b>refrigerador de Carnot</b>.</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "O ciclo de Carnot",
  },
  {
    kicker: '5.5', title: "Os princípios de Carnot", sub: "limites definidos por duas temperaturas",
    body: `
      <p class="lede">Dois <b>princípios de Carnot</b> decorrem da segunda lei:</p>
      <ol><li>Uma máquina irreversível é sempre menos eficiente que uma reversível operando entre os mesmos dois reservatórios.</li><li>Todas as máquinas reversíveis entre os mesmos dois reservatórios têm a mesma eficiência.</li></ol>
      <p>Assim, a eficiência de uma máquina reversível depende apenas das temperaturas dos reservatórios, o que define a <b>escala termodinâmica (Kelvin) de temperatura</b>: <i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>. Com ela, os melhores desempenhos possíveis são</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>em kelvin, sempre. Aumentar <i>T</i><sub>H</sub> ou reduzir <i>T</i><sub>L</sub> eleva o limite, e é por isso que as usinas perseguem temperaturas de vapor cada vez mais altas.</p>
      <p><b>Exemplos.</b></p>
      <ul><li>Uma máquina entre ${M.EX_ENG.TH} K e ${M.EX_ENG.TL} K: no máximo 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%.</li>
      <li>Um refrigerador a ${M.EX_FR.TL} °C em uma cozinha a ${M.EX_FR.TH} °C: COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}.</li>
      <li>Uma bomba de calor mantendo uma casa a ${M.EX_HP.TH} °C quando lá fora está a ${M.EX_HP.TL} °C: COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}.</li>
      <li>Um inventor afirma ter uma máquina que retira ${M.CLAIM.QH} kJ de uma fonte a ${M.CLAIM.TH} K, rejeita a ${M.CLAIM.TL} K e entrega ${M.CLAIM.W} kJ: η = ${f(100 * M.CLAIM_ETA, 0)}%, acima do limite de ${f(100 * M.CLAIM_MAX, 0)}%. Impossível.</li></ul>
      <p>As máquinas reais ficam bem aquém desses limites, mas os limites dizem ao engenheiro quanto espaço ainda resta.</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "A eficiência de Carnot",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "Um reservatório de energia térmica a alta temperatura: a fornalha ou o reator. Ele fornece calor sem que sua temperatura mude.", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "Um reservatório de energia térmica a baixa temperatura: um rio, um lago, a atmosfera. Ele absorve o calor rejeitado.", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "A máquina opera em ciclo, então não armazena energia: a cada ciclo, calor fornecido = trabalho produzido + calor rejeitado.", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "Os fluxos de energia, como correntes: de cada 100 unidades de calor fornecidas, 38 saem como trabalho e 62 são rejeitadas.", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "Uma máquina que transforma todo o calor de um reservatório em trabalho, sem rejeitar nada. O enunciado de Kelvin–Planck diz que ela não pode existir.", facts: () => [["η alegado", '100%'], ['status', "viola a segunda lei"]] },
  kitchen: { text: "O ambiente quente. As serpentinas do refrigerador, na parte de trás, rejeitam calor para ele.", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "O compartimento frio dos alimentos, do qual o calor é retirado.", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "O refrigerador: um ciclo acionado pelo trabalho do compressor, levando calor do frio para o quente.", facts: () => [['COP_R', f(M.COP_R, 1)], ["COP como bomba de calor", f(M.COP_HP, 1)]] },
  rflows: { text: "Calor retirado mais trabalho fornecido é igual ao calor rejeitado: Q_H = Q_L + W.", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "Um dispositivo que leva calor do frio para o quente sem trabalho fornecido. O enunciado de Clausius diz que ele não pode existir.", facts: () => [["W fornecido", '0'], ['status', "viola a segunda lei"]] },
  floor: { text: "O atrito entre o bloco e o piso transforma a energia cinética do bloco em energia interna, aquecendo um pouco ambos.", facts: s => [["energia dissipada até agora", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `Um bloco de ${M.SLIDE.m} kg lançado a ${M.SLIDE.V} m/s.`, facts: () => [["EC no início", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "O processo inverso: o piso quente esfriando e empurrando o bloco de volta. Ele conservaria a energia, mas nunca acontece: o atrito é uma irreversibilidade.", facts: () => [['observed', 'never']] },
  kebars: { text: "A energia cinética cai a zero; a energia interna aumenta na mesma quantidade.", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J, conservados`]] },
  gas: { text: "Um quilograma de ar, o fluido de trabalho. Sua temperatura permanece fixa nas isotermas e muda nas adiabáticas.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "Um êmbolo sem atrito, movido devagar o bastante para que o gás passe por estados de equilíbrio.", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "O cilindro fica sobre o reservatório quente na expansão isotérmica, sobre um isolante nas adiabáticas, sobre o reservatório frio na compressão isotérmica.", facts: s => [['now', ["reservatório quente", 'insulation', "reservatório frio", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "Duas isotermas (vermelha a T_H, azul a T_L) e duas adiabáticas. O calor só cruza nas isotermas, a uma única temperatura cada: é isso que a torna reversível.", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "O estado atual. A área delimitada pelo laço é o trabalho líquido por ciclo.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "A eficiência de Carnot para um sumidouro a 300 K. Ela sobe rapidamente no início, depois cada vez mais devagar em direção a 1.", facts: () => [["a 600 K", '50%'], ["a 1500 K", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "Uma máquina entre 800 K e 300 K: nenhuma máquina, por mais perfeita, consegue transformar mais do que essa fração do seu calor em trabalho.", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "Uma máquina alegada acima da curva: mais eficiente que uma máquina reversível entre as mesmas temperaturas, então não pode existir.", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "Uma temperatura de fonte e o melhor que qualquer máquina pode fazer com ela, rejeitando calor a 300 K.", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
