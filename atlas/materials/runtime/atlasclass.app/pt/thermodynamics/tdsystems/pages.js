// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Sistemas e propriedades", sub: "o que a termodinâmica acompanha",
    body: `
      <p class="lede">A termodinâmica é a ciência da energia: como ela é armazenada, como se move na forma de calor e de trabalho, e por que alguns desses movimentos acontecem por conta própria enquanto outros nunca acontecem. Ela move usinas, motores a jato, refrigeradores e o resfriamento de todo chip de computador.</p>
      <p>No cilindro, uma quantidade fixa de gás é aquecida por baixo. Suas moléculas aceleram, ele se expande e levanta o êmbolo com peso: o calor entrou pela base, e o trabalho saiu pelo topo. Resfrie-o, e as duas setas se invertem.</p>
      <p>Todo problema de termodinâmica começa do mesmo jeito: escolha o <b>sistema</b>, a parte do mundo cuja contabilidade você vai fazer, e desenhe sua fronteira. Depois pergunte o que cruza essa fronteira (calor, trabalho, massa) e em que estado o sistema está antes e depois. Este capítulo monta essa contabilidade: sistemas, propriedades e estados, pressão, temperatura e processos.</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: "Calor entra, trabalho sai",
  },
  {
    kicker: '1.1', title: "Sistemas e volumes de controle", sub: "fechados, abertos e isolados",
    body: `
      <p class="lede">Um <b>sistema</b> é qualquer quantidade de matéria ou região do espaço que escolhemos estudar. Tudo o que fica fora dele é a <b>vizinhança</b>, e a superfície entre os dois é a <b>fronteira</b>. A fronteira pode ser real ou imaginária, fixa ou móvel.</p>
      <ul><li><b>Sistema fechado</b> (uma massa de controle): uma quantidade fixa de massa. Nenhuma massa cruza a fronteira, mas a energia pode, como calor ou trabalho. O gás sob o êmbolo é um deles; sua fronteira se move à medida que o êmbolo sobe.</li>
      <li><b>Sistema aberto</b> (um <b>volume de controle</b>): uma região do espaço, em geral em volta de um dispositivo, por onde a massa escoa. Sua fronteira é a <b>superfície de controle</b>. Bocais, turbinas, compressores, bombas e trocadores de calor são todos analisados assim.</li>
      <li><b>Sistema isolado</b>: nem massa nem energia cruzam sua fronteira. Um frasco selado e perfeitamente isolado chega perto. O universo como um todo é um.</li></ul>
      <p>Escolher o sistema é uma decisão, não um fato sobre o dispositivo. O mesmo motor de automóvel pode ser estudado como um volume de controle (ar e combustível entrando, escape saindo) ou, para um tempo, como a massa fechada de gás presa em um cilindro. Escolha o que facilitar mais a contagem das travessias.</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: "Fechado, aberto e isolado",
  },
  {
    kicker: '1.2', title: "Propriedades, estado e equilíbrio", sub: "intensivas e extensivas",
    body: `
      <p class="lede">Uma <b>propriedade</b> é qualquer característica mensurável de um sistema: pressão <i>P</i>, temperatura <i>T</i>, volume <i>V</i>, massa <i>m</i>, energia <i>E</i>. Corte um sistema ao meio e pergunte quais propriedades mudam.</p>
      <ul><li>As propriedades <b>intensivas</b> não dependem do tamanho: <i>T</i>, <i>P</i>, densidade ρ. Cada metade tem os mesmos valores que o todo.</li><li>As propriedades <b>extensivas</b> crescem com o tamanho: <i>m</i>, <i>V</i>, <i>E</i>. Cada metade tem a metade.</li></ul>
      <p>Uma propriedade extensiva dividida pela massa é uma propriedade <b>específica</b>, que é intensiva: volume específico <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ, energia específica <i>e</i> = <i>E</i>/<i>m</i>. As letras minúsculas indicam por unidade de massa.</p>
      <p><b>Exemplo.</b> Uma caixa rígida contém ${f(M.BLK.V, 3)} m³ de ar a ${M.BLK.P} kPa e ${M.BLK.T} K. Aqui o ar se comporta como um gás ideal (Capítulo 2), com <i>R</i> = ${M.AIR.R} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>Deslize uma divisória para dentro e afaste as metades: cada uma contém ${f(M.BLK_M / 2, 3)} kg em ${f(M.BLK.V / 2, 3)} m³, ainda a ${M.BLK.P} kPa, ${M.BLK.T} K e ${f(M.BLK_RHO, 3)} kg/m³.</p>
      <p>O <b>estado</b> de um sistema é o conjunto dos valores de suas propriedades. Um sistema está em <b>equilíbrio</b> quando nada muda dentro dele por conta própria: sem forças desequilibradas (mecânico), sem diferenças de temperatura (térmico), sem reações líquidas ou mudanças de fase. As propriedades só são definidas para estados de equilíbrio. O <b>postulado de estado</b> diz quantas são necessárias para determiná-lo: para um <b>sistema compressível simples</b> (aquele em que só o trabalho de compressão importa, o que abrange a maioria dos fluidos), duas propriedades intensivas independentes fixam o estado. Todas as outras decorrem delas.</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: "Metade de um sistema",
  },
  {
    kicker: '1.3', title: "Pressão", sub: "absoluta, manométrica e vácuo",
    body: `
      <p class="lede">A <b>pressão</b> é a força normal que um fluido exerce por unidade de área, <i>P</i> = <i>F</i>/<i>A</i>. Sua unidade no SI é o pascal, 1 Pa = 1 N/m²; os engenheiros trabalham sobretudo em quilopascals e megapascals. A pressão atmosférica padrão é 101.325 kPa = 1 atm.</p>
      <p>A maioria dos manômetros indica a diferença entre uma pressão e a atmosfera ao redor:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>As relações termodinâmicas sempre usam a pressão <b>absoluta</b>. Um pneu a “220 kPa” está a cerca de 320 kPa absolutos; um condensador de vapor a ${M.VAC.abs} kPa absolutos está sob um vácuo de ${f(M.PATM - M.VAC.abs, 1)} kPa quando o ar de fora está a ${M.PATM} kPa.</p>
      <p>Em um fluido em repouso, a pressão cresce com a profundidade porque cada camada sustenta o peso do fluido acima dela:</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p>É assim que funciona um <b>manômetro</b>. Um ramo de um tubo em U é ligado ao tanque e o outro fica aberto ao ar. O líquido se estabiliza onde a pressão extra do tanque é equilibrada por uma coluna mais alta no lado aberto.</p>
      <p><b>Exemplo.</b> O mercúrio (ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³) fica <i>h</i> = ${f(M.MANO.h, 2)} m mais alto no ramo aberto, e a atmosfera está a ${M.PATM} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: "Um manômetro em um tanque",
  },
  {
    kicker: '1.4', title: "Temperatura e a lei zero", sub: "aquilo em que os termômetros concordam",
    body: `
      <p class="lede">Encoste um bloco quente em um frio e o calor flui até que suas temperaturas se igualem: eles atingem o <b>equilíbrio térmico</b>. A <b>lei zero da termodinâmica</b> diz que, se dois corpos estão cada um em equilíbrio térmico com um terceiro, eles estão em equilíbrio térmico entre si.</p>
      <p>Parece óbvio, mas é o que torna possíveis os termômetros. O termômetro é o terceiro corpo: se ele indica o mesmo em A e em B, então A e B não trocariam calor se se tocassem.</p>
      <p>As escalas de temperatura são construídas sobre estados reprodutíveis, como a água congelando e fervendo a 1 atm. Duas das quatro escalas começam no <b>zero absoluto</b>, a menor temperatura possível; são essas que as equações da termodinâmica usam.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>Um kelvin e um grau Celsius têm o mesmo tamanho, então uma <i>diferença</i> de temperatura é a mesma nos dois: Δ<i>T</i>(K) = Δ<i>T</i>(°C). Da mesma forma, Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K).</p>
      <p><b>Exemplo.</b> A temperatura ambiente, ${M.SCALE.ex} °C, é ${f(M.toK(M.SCALE.ex), 2)} K, ${f(M.toF(M.SCALE.ex), 0)} °F e ${f(M.toR(M.SCALE.ex), 2)} R. Dobrar “25 °C” para 50 °C não dobra nada de físico: na escala absoluta ela vai de ${f(M.toK(25), 2)} K a ${f(M.toK(50), 2)} K, um aumento de ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}%.</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: "Uma temperatura, quatro escalas",
  },
  {
    kicker: '1.5', title: "Processos e ciclos", sub: "caminhos entre estados",
    body: `
      <p class="lede">Qualquer mudança de um estado de equilíbrio para outro é um <b>processo</b>, e a série de estados por que ele passa é seu <b>caminho</b>. Um <b>ciclo</b> é uma série de processos que devolve o sistema ao seu estado inicial.</p>
      <p>Um caminho só pode ser desenhado se todo estado ao longo dele for um estado de equilíbrio. Um processo lento o bastante para isso é de <b>quase-equilíbrio</b> (ou quase-estático). Os processos reais são mais rápidos, mas muitos chegam perto: em um motor de automóvel, o êmbolo se move devagar comparado com a velocidade do som no gás, de modo que a pressão permanece quase uniforme.</p>
      <p>Os processos que mantêm uma propriedade fixa recebem um nome com o prefixo <i>iso</i>:</p>
      <ul><li><b>isotérmico</b>: <i>T</i> constante;</li><li><b>isobárico</b>: <i>P</i> constante;</li><li><b>isocórico</b> (isométrico): <i>v</i> constante;</li><li><b>isentrópico</b>: entropia constante (Capítulo 6).</li></ul>
      <p>A figura percorre um ciclo de quatro processos em um diagrama <i>P</i>–<i>v</i>. O ar é comprimido de 1 a 2, aquecido a volume constante de 2 a 3, expandido de 3 a 4 e resfriado a volume constante de volta a 1, o ciclo idealizado de um motor a gasolina (Capítulo 7). No estado 1, ele está a ${M.CYC.P1} kPa e ${f(M.CYC.v1, 2)} m³/kg, então <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K; no estado 3, a ${M.CYC.P3} kPa e ${f(M.CYC.v2, 2)} m³/kg, <i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K.</p>
      <p>A cada volta, todas as propriedades retornam ao valor inicial. O calor e o trabalho não: eles dependem do caminho percorrido, e é por isso que não são propriedades. A área delimitada pelo laço é o trabalho líquido que o ciclo fornece (Capítulo 3).</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: "Um ciclo em um diagrama P–v",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: "Uma massa fixa de gás. O calor pode entrar ou sair pela sua fronteira, e o trabalho pode cruzá-la à medida que o êmbolo se move, mas nenhum gás entra nem sai.", facts: s => [["volume do gás", `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? "aquecido, expandindo" : "resfriado, contraindo"]] },
  piston: { text: "O êmbolo e o peso fazem parte da vizinhança. O peso mantém constante a pressão sobre o gás enquanto o êmbolo se move.", facts: () => [["parte de", "vizinhança"]] },
  boundary: { text: "A superfície entre o sistema e a vizinhança. Aqui ela é real (as paredes do cilindro e a face do êmbolo) e se move à medida que o êmbolo se move.", facts: () => [["massa cruzando", "nenhuma: um sistema fechado"]] },
  heatIn: { text: "Calor: energia que cruza a fronteira por causa de uma diferença de temperatura. Entra enquanto o fogão está mais quente que o gás, sai enquanto está mais frio.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "para dentro do gás" : "para fora do gás"]] },
  workOut: { text: "Trabalho: energia que cruza como uma força atuando ao longo de uma distância. O gás em expansão empurra o êmbolo para cima, então o trabalho sai do sistema.", facts: s => [['direction', M.sysRate(s.c) > 0 ? "realizado pelo gás" : "realizado sobre o gás"]] },
  open: { text: "Um bocal: o fluido entra, acelera à medida que a passagem se estreita e sai. A massa cruza continuamente a superfície de controle, levando energia consigo.", facts: () => [["analisado como", "um volume de controle"], ["a massa cruza", 'yes']] },
  surface: { text: "Uma superfície de controle é desenhada onde for conveniente, em geral logo em volta do dispositivo. Ela pode cortar o fluido onde ele entra e sai.", facts: () => [['boundary', "fixo no espaço"]] },
  isolated: { text: "Selado e isolado, com paredes rígidas: nem massa, nem calor, nem trabalho podem cruzar. Sua energia total não pode mudar.", facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: "Metade do sistema. Suas propriedades extensivas são metade das do todo; as intensivas permanecem inalteradas.", facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: "A outra metade: igual à primeira. O volume específico v = V/m é o mesmo nas duas e no todo.", facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: "A divisória apenas divide o sistema; o estado do ar de cada lado permanece inalterado. Esse é o teste das propriedades intensivas.", facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: "Um tanque rígido de gás cuja pressão absoluta sobe e desce. Sua pressão é a mesma em todo o interior, inclusive na boca do tubo que leva ao manômetro.", facts: s => [["P (absoluta)", `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: "Um tubo em U com mercúrio. O tanque empurra um lado e a atmosfera o outro; a diferença de nível h mede a diferença de pressão, ρgh.", facts: s => { const P = M.manoP(s.c); return [['h', `${f(M.manoH(P) * 100, 1)} cm de mercúrio`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: "A pressão absoluta é medida a partir do vácuo perfeito; a pressão manométrica, a partir da atmosfera. As equações da termodinâmica exigem o valor absoluto.", facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: "A escala kelvin: absoluta, com 0 K no zero absoluto e passos do mesmo tamanho que os de Celsius.", facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: "A escala Celsius: 0 °C no ponto de gelo, 100 °C no ponto de vapor (a 1 atm).", facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: "A escala Fahrenheit: 32 °F e 212 °F nos mesmos dois pontos, separados por 180 passos.", facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: "A escala Rankine: absoluta, com passos do tamanho dos de Fahrenheit. Usada com as unidades inglesas.", facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: "O ponto de gelo e o ponto de vapor da água a 1 atm, lidos em cada escala. Todo termômetro no mesmo nível indica a mesma temperatura, em suas próprias unidades.", facts: () => [["ponto de gelo", "273.15 K = 0 °C = 32 °F = 491.67 R"], ["ponto de vapor", "373.15 K = 100 °C = 212 °F = 671.67 R"]] },
  cycle: { text: "Quatro processos de quase-equilíbrio que levam o ar de volta ao estado 1. Toda propriedade retorna ao seu primeiro valor ao fim de cada volta.", facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: "O estado do ar, movendo-se ao longo do caminho. Duas propriedades independentes (aqui P e v) o fixam; a temperatura decorre de Pv = RT.", facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: "A área delimitada pelo ciclo. Percorrido no sentido horário, o gás realiza mais trabalho ao se expandir do que se realiza sobre ele ao comprimi-lo: a diferença é o trabalho líquido do ciclo.", facts: () => [['sense', "sentido horário: trabalho líquido produzido"]] },
};
