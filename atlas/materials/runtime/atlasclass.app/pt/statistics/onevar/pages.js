// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FIVE, H = M.HEIGHT, S1 = M.STUDENTS[M.ONE];
const nine = M.NINE, nineS = [...nine].sort((a, b) => a - b), nOut = M.NINE_OUT, top = nine[M.NINE_TOP];
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const busF = M.BUS5, carF = M.CAR5;
const below2 = M.MEAN - 2 * M.SD;
const within = k => M.TIMES.filter(v => Math.abs(v - M.MEAN) <= k * M.SD).length / M.N;
const PEAK = M.BINS.reduce((a, b) => b.n > a.n ? b : a);
const zEx = M.zOf(M.Z_EX.x), zB = M.zOf(M.CALC.below), zA = M.zOf(M.CALC.between[0]), zP = M.normInv(M.CALC.pct);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Explorando dados de uma variável", sub: "forma, centro e dispersão",
    body: `
      <p class="lede">A estatística é a ciência de aprender com dados, e os dados variam.</p>
      <p>${M.N} alunos de uma turma responderam a duas perguntas: como você vai à escola e quantos minutos leva? Na figura, cada bola é um aluno, caindo na reta numérica no seu tempo de deslocamento.</p>
      <p>Nenhuma manhã é igual à outra. Os tempos vão de ${F.min} a ${F.max} minutos, e cerca de três quartos deles são de ${F.q3} ou menos. Esse padrão, quais valores ocorrem e com que frequência, é a <b>distribuição</b> da variável.</p>
      <p>Abaixo dos pontos, um <b>histograma</b> conta os mesmos tempos em classes de ${M.BIN.w} minutos, e abaixo dele um <b>gráfico acumulado</b> os soma.</p>
      <p>Este capítulo dá nome aos tipos de variáveis, os representa em tabelas e gráficos, descreve uma distribuição por sua <b>forma</b>, <b>centro</b> e <b>dispersão</b>, mede cada uma com um número e termina com o modelo mais útil de todos: a <b>distribuição normal</b>.</p>`,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "Quarenta deslocamentos",
  },
  {
    kicker: '1.1', title: "Introdução à estatística", sub: "o que podemos aprender com dados?",
    body: `
      <p class="lede">Dados são informações sobre <b>indivíduos</b>; uma <b>variável</b> é uma característica que muda de um indivíduo para outro.</p>
      <p>Aqui os indivíduos são os ${M.N} alunos. A bola vermelha é o aluno ${M.ONE + 1}: vai de ${S1.mode}, ${S1.time} minutos. Um aluno é uma linha do conjunto de dados; cada variável é uma coluna.</p>
      ${tbl(['student', 'mode', "tempo (min)"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p>Uma <b>pergunta estatística</b> espera variabilidade na resposta. “Quanto tempo o aluno ${M.ONE + 1} leva para chegar à escola?” tem uma só resposta. “Quanto tempo os alunos desta turma levam para chegar à escola?” tem ${M.N} e pergunta sobre a distribuição deles.</p>
      <p>A variação está em toda parte, então um padrão nos dados pode ser real ou fruto do acaso. A estatística separa os dois. As perguntas que ela faz são sempre as mesmas: quem foi medido, o que foi medido, como, e o que se pode concluir sobre quem.</p>
      <p>Essas ${M.N} respostas descrevem esta turma. Conclusões sobre todos os alunos da escola exigiriam uma amostra aleatória deles (Capítulo 3).</p>`,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "Um aluno, uma linha",
  },
  {
    kicker: '1.2', title: "A linguagem da variação", sub: "variáveis categóricas e quantitativas",
    body: `
      <p class="lede">Uma variável <b>categórica</b> coloca cada indivíduo em um grupo. Uma variável <b>quantitativa</b> dá a cada indivíduo um número que pode ser contado ou medido.</p>
      <p>Como um aluno se desloca (a pé, de bicicleta, de ônibus, de carro) é categórico. O tempo de deslocamento em minutos é quantitativo: fazer contas com ele tem sentido, e seus valores ficam em uma escala numérica.</p>
      <p>Na figura, as mesmas ${M.N} bolas se movem entre as duas visões. Na reta numérica, cada uma fica no seu tempo; separadas por meio de transporte, formam quatro grupos. Os indivíduos não mudam, apenas a variável que observamos.</p>
      <p>As variáveis quantitativas são <b>discretas</b> (contagens que podem ser listadas: o número de irmãos) ou <b>contínuas</b> (medições em um intervalo: um tempo, uma altura).</p>
      <p><b>Cuidado.</b> Nem todo número é quantitativo. Um CEP ou o número de uma camisa identifica um grupo; sua média não significa nada, então é categórico. Uma variável quantitativa pode virar categórica por agrupamento: “mais de 20 minutos, sim ou não.”</p>`,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "Duas variáveis, uma turma",
  },
  {
    kicker: '1.3', title: "Representando uma variável categórica com tabelas", sub: "frequência e frequência relativa",
    body: `
      <p class="lede">Uma <b>tabela de frequências</b> lista cada categoria com sua contagem. Uma <b>tabela de frequências relativas</b> dá cada contagem como uma proporção do total.</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "frequência relativa", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>As frequências relativas somam 1 (ou 100%), exceto por arredondamento. Elas permitem comparar grupos de tamanhos diferentes: uma turma de 25 e uma escola de 2000 podem ter, cada uma, ${pc(M.REL.bus)} de usuários de ônibus.</p>
      <p><b>No contexto.</b> ${M.COUNT.bus} dos ${M.N} alunos, uma proporção de ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)}, vão de ônibus: a forma mais comum de esta turma chegar à escola.</p>
      <p>A categoria mais comum é a <b>moda</b> de uma variável categórica. Uma tabela com duas variáveis categóricas juntas, uma tabela de dupla entrada, aparece no Capítulo 2.</p>`,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "Contando por categoria",
  },
  {
    kicker: '1.4', title: "Representando uma variável categórica com gráficos", sub: "gráficos de barras e gráficos de setores",
    body: `
      <p class="lede">Um <b>gráfico de barras</b> desenha cada categoria como uma barra cuja altura é sua frequência ou frequência relativa. Um <b>gráfico de setores</b> dá a cada categoria uma fatia do círculo, proporcional à sua frequência.</p>
      <p>As barras de um gráfico de barras ficam separadas, pois não há escala entre as categorias, e a ordem delas é uma escolha. Ordená-las pela altura facilita ver a maior.</p>
      <p>O ângulo de uma fatia é sua frequência relativa × 360°: a fatia do ônibus é ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}°. Um gráfico de setores só funciona quando as categorias formam um todo e cada indivíduo está em exatamente uma delas.</p>
      <p><b>Descrevendo uma distribuição categórica.</b> Cite as categorias mais e menos frequentes e compare com proporções, no contexto: “${pc(M.REL.bus)} dos alunos vão de ônibus, mais do que qualquer outro meio; ${pc(M.REL.walk, 1)} vão a pé.”</p>
      <p><b>Gráficos enganosos.</b> Um gráfico de barras cujo eixo vertical não começa em zero exagera as diferenças. Figuras e gráficos de setores em 3D, que mudam a área e a profundidade além da altura, também exageram. Leia a escala antes da forma.</p>`,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "Barras e fatias",
  },
  {
    kicker: '1.5', title: "Representando uma variável quantitativa com gráficos", sub: "gráficos de pontos, ramo-e-folhas, histogramas e gráficos acumulados",
    body: `
      <p class="lede">Um gráfico de uma variável quantitativa mostra sua distribuição na reta numérica: onde estão os valores e como se agrupam e se espalham.</p>
      <p>Um <b>gráfico de pontos</b> coloca um ponto por indivíduo acima do seu valor. Um <b>diagrama de ramo-e-folhas</b> separa cada valor em um ramo (aqui, as dezenas) e uma folha (as unidades):</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>Legenda: 1 | 4 significa 14 minutos. Ambos mantêm todos os valores.</p>
      <p>Um <b>histograma</b> conta os valores em intervalos iguais, ou classes, aqui com ${M.BIN.w} minutos de largura; as barras se tocam, porque a escala é contínua. Um tempo de exatamente 15 vai na classe de 15 a 20. Uma largura de classe diferente pode mudar a imagem, então escolha uma que mostre a forma sem esconder detalhes.</p>
      <p>Um <b>gráfico acumulado</b> marca, no final de cada classe, a proporção de valores abaixo dela. Ele permite ler percentis: ${pc(M.pctAt(M.PCT.t))} da turma levou menos de ${M.PCT.t} minutos, e o gráfico cruza 0.5 na mediana, cerca de ${M.OGIVE_MED} minutos.</p>`,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "Quatro maneiras de desenhar",
  },
  {
    kicker: '1.6', title: "Descrevendo a distribuição de uma variável quantitativa", sub: "forma, centro, dispersão e características incomuns",
    body: `
      <p class="lede">Descreva uma distribuição por sua <b>forma</b>, <b>centro</b>, <b>dispersão</b> e quaisquer <b>características incomuns</b>, sempre no contexto dos dados.</p>
      <p><b>Forma.</b> <b>Simétrica</b>: os dois lados são aproximadamente um espelho do outro. <b>Assimétrica à direita</b>: uma cauda longa em direção aos valores maiores. <b>Assimétrica à esquerda</b>: uma cauda longa em direção aos valores menores. A assimetria recebe o nome da cauda, não do pico. Conte também os picos: <b>unimodal</b>, <b>bimodal</b> (dois agrupamentos, muitas vezes dois grupos misturados) ou <b>uniforme</b> (sem pico claro).</p>
      <p><b>Características incomuns.</b> <b>Lacunas</b> (trechos sem valores), <b>agrupamentos</b> e <b>valores atípicos</b>: valores distantes dos demais.</p>
      <p><b>A turma, descrita.</b> A distribuição dos tempos de deslocamento é unimodal e assimétrica à direita, com pico entre ${PEAK.a} e ${PEAK.b} minutos. A mediana é cerca de ${F.med} minutos, e os tempos vão de ${F.min} a ${F.max} minutos. Há uma lacuna de ${M.WHISK.hi} a ${F.max} minutos, e ${F.max} minutos é um possível valor atípico.</p>
      <p>As palavras “cerca de” e “aproximadamente” cabem aqui: a forma é avaliada a olho. 1.7 e 1.8 dão números ao centro e à dispersão e trazem uma regra para valores atípicos.</p>`,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "Quatro formas",
  },
  {
    kicker: '1.7', title: "Medidas-resumo: centro", sub: "média, mediana e qual delas resiste",
    body: `
      <p class="lede">A <b>média</b> é a soma dos valores dividida pela quantidade deles. A <b>mediana</b> é o valor do meio quando estão em ordem.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>Nove alunos da turma, em ordem: ${nineS.join(', ')}. A média é ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)} minutos. A mediana é o 5º dos 9 valores, ${M.NINE_MED} minutos. Com uma quantidade par, a mediana é a média dos dois valores do meio.</p>
      <p><b>A média é o ponto de equilíbrio.</b> Coloque os valores em uma barra: ela se equilibra em <i>x̄</i> (vermelho), onde as distâncias de cada lado se anulam. A mediana (azul) só conta: metade dos valores de cada lado.</p>
      <p><b>Resistência.</b> Na figura, o deslocamento de ${top} minutos vai até ${top + M.SLIDE.by}. A média o acompanha, até ${M.mean(nOut).toFixed(1)} minutos; a mediana fica em ${M.median(nOut)}. A mediana é <b>resistente</b> a valores extremos; a média não é.</p>
      <p>Assim, em uma distribuição assimétrica à direita a média é puxada em direção à cauda, ficando acima da mediana: para a turma toda, <i>x̄</i> = ${M.MEAN.toFixed(1)} e a mediana é ${F.med}. Assimétrica à esquerda, a média fica abaixo da mediana. Para uma distribuição assimétrica ou com valores atípicos, informe a mediana.</p>`,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "O ponto de equilíbrio",
  },
  {
    kicker: '1.7', title: "Medidas-resumo: dispersão", sub: "amplitude, intervalo interquartil e desvio padrão",
    body: `
      <p class="lede">O <b>desvio padrão</b> mede a distância típica dos valores até a média.</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>Os desvios (vermelho) somam zero; seus quadrados somam ${M.SS.toFixed(2)}. Divida por <i>n</i> − 1 = ${nine.length - 1} para obter a <b>variância</b>, <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)}, e tire a raiz quadrada: <i>s</i> = ${M.NINE_SD.toFixed(2)} minutos.</p>
      <p><b>Interprete no contexto:</b> esses nove tempos de deslocamento variam tipicamente cerca de ${M.NINE_SD.toFixed(1)} minutos em relação à média de ${M.NINE_MEAN.toFixed(1)} minutos. <i>s</i> é 0 somente quando todos os valores são iguais e, como a média, não é resistente.</p>
      <p>A <b>amplitude</b> é máx − mín. Os <b>quartis</b> Q<sub>1</sub> e Q<sub>3</sub> são as medianas das metades inferior e superior (deixando de fora a própria mediana quando <i>n</i> é ímpar); a <b>amplitude interquartil</b>, AIQ = Q<sub>3</sub> − Q<sub>1</sub>, é a dispersão da metade central e é resistente. O <b>percentil</b> <i>p</i> é o valor com <i>p</i>% dos dados abaixo dele.</p>
      <p>Para a turma toda: amplitude ${M.RANGE}, AIQ ${F.q3} − ${F.q1} = ${M.IQR}, <i>s</i> = ${M.SD.toFixed(1)} minutos.</p>`,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "Desvios em relação à média",
  },
  {
    kicker: '1.7', title: "Mudança de unidades", sub: "somar e multiplicar todos os valores",
    body: `
      <p class="lede">Somar uma constante a todos os valores desloca o centro e mantém a dispersão. Multiplicar todos os valores por uma constante multiplica ambos.</p>
      <p>Dez temperaturas máximas diárias em °C, convertidas para °F por <i>F</i> = 1.8<i>C</i> + 32. A figura faz isso em duas etapas: cada valor × 1.8 (os pontos se afastam), depois + 32 (eles se movem juntos).</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p>Para <i>y</i> = <i>a</i> + <i>bx</i> (<i>b</i> > 0): as medidas de centro e posição (média, mediana, quartis, percentis) viram <i>a</i> + <i>b</i> × o valor antigo. As medidas de dispersão (amplitude, AIQ, desvio padrão) são multiplicadas por <i>b</i> e ignoram <i>a</i>. A variância é multiplicada por <i>b</i>². A forma não muda.</p>
      <p><b>O erro comum:</b> somar 32 ao desvio padrão. Deslocar todos os valores move todos juntos; as distâncias entre eles, e até a média, continuam iguais.</p>`,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C para °F",
  },
  {
    kicker: '1.8', title: "Representações gráficas de medidas-resumo", sub: "o boxplot e a regra de 1.5 × IQR",
    body: `
      <p class="lede">Um <b>boxplot</b> desenha o resumo de cinco números: uma caixa de Q<sub>1</sub> a Q<sub>3</sub>, uma linha na mediana e hastes até o menor e o maior valores que não são atípicos.</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>A regra de 1.5 × AIQ.</b> Um valor é <b>atípico</b> se estiver a mais de 1.5 × AIQ abaixo de Q<sub>1</sub> ou acima de Q<sub>3</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>Nenhum tempo está abaixo de ${f(M.FENCE.lo)}; ${M.OUTLIERS.join(', ')} está acima de ${f(M.FENCE.hi)}, então é atípico e é desenhado separado. A haste direita para em ${M.WHISK.hi}, o maior tempo que não é atípico. Outra regra usada por alguns: mais de 2 desvios padrão da média, aqui acima de ${(M.MEAN + 2 * M.SD).toFixed(1)}.</p>
      <p>Um boxplot mostra a assimetria: aqui a haste direita é mais longa e a mediana fica mais perto de Q<sub>1</sub>, então os tempos são assimétricos à direita. Ele esconde o resto: a lacuna, o número de picos e <i>n</i>. Cada quarto dos dados, e não cada quarto do comprimento, contém cerca de um quarto dos valores.</p>`,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "Cinco números e uma cerca",
  },
  {
    kicker: '1.9', title: "Comparando distribuições de uma variável quantitativa", sub: "forma, centro, dispersão e valores atípicos, lado a lado",
    body: `
      <p class="lede">Para comparar distribuições, desenhe-as na mesma escala e compare forma, centro, dispersão e características incomuns, no contexto e com palavras comparativas.</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>Forma.</b> Os deslocamentos de ônibus são aproximadamente simétricos. Os de carro são assimétricos à direita, com um valor atípico em ${M.CAR_OUT.join(', ')} minutos (acima de Q<sub>3</sub> + 1.5 × AIQ = ${M.CARF.hi}).</p>
      <p><b>Centro.</b> A mediana do deslocamento de ônibus, ${busF.med} minutos, é ${busF.med - carF.med} minutos maior que a mediana do deslocamento de carro, ${carF.med} minutos.</p>
      <p><b>Dispersão.</b> Os deslocamentos de carro variam mais: uma AIQ de ${carF.q3 - carF.q1} minutos contra ${busF.q3 - busF.q1}, e uma amplitude de ${carF.max - carF.min} contra ${busF.max - busF.min}.</p>
      <p>Compare medianas e AIQs quando a distribuição é assimétrica ou tem valores atípicos. Listas de números não são uma comparação: diga qual é maior. Gráficos para comparar: gráficos de pontos lado a lado, boxplots paralelos, ramo-e-folhas back-to-back e histogramas empilhados na mesma escala.</p>`,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "Ônibus contra carro",
  },
  {
    kicker: '1.10', title: "A distribuição normal", sub: "a regra empírica e os escores z",
    body: `
      <p class="lede">Uma <b>distribuição normal</b> é simétrica, unimodal e em forma de sino. Ela é determinada pela média μ e pelo desvio padrão σ, escrita N(μ, σ).</p>
      <p>As alturas de mulheres adultas são próximas de N(${H.mu}, ${H.sigma}) em cm. O histograma mostra ${H.n} delas, desenhado de modo que sua área seja 1, com a curva normal sobreposta. μ e σ descrevem um modelo ou uma população; <i>x̄</i> e <i>s</i> descrevem os dados (aqui ${M.H_MEAN.toFixed(1)} e ${M.H_SD.toFixed(1)} cm).</p>
      <p><b>A regra empírica.</b> Em qualquer distribuição normal, cerca de 68% dos valores ficam a até 1σ de μ, 95% a até 2σ e 99.7% a até 3σ.</p>
      ${tbl(['within', "1 DP", "2 DP", "3 DP"], [["modelo normal", '68%', '95%', '99.7%'], [`as ${H.n} alturas`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>Escores z.</b> Um <b>escore padronizado</b> diz quantos desvios padrão um valor está da média e em que direção:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>Uma mulher com ${M.Z_EX.x} cm de altura está ${zEx.toFixed(2)} desvios padrão acima da altura média. Os escores z permitem comparar valores em escalas diferentes; padronizar produz uma distribuição com média 0 e DP 1, a <b>normal padrão</b>.</p>
    `,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "Cálculos com a normal", sub: "áreas, percentis e o valor em um percentil",
    body: `
      <p class="lede">Em um modelo normal, a proporção de valores em um intervalo é a área sob a curva sobre ele.</p>
      <p><b>Abaixo de um valor.</b> Que proporção das mulheres é mais baixa que ${M.CALC.below} cm?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>Cerca de ${pc(M.P_BELOW, 1)} das mulheres são mais baixas que ${M.CALC.below} cm: ${M.CALC.below} cm está aproximadamente no percentil ${Math.round(100 * M.P_BELOW)}. Acima dele fica 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)}.</p>
      <p><b>Entre dois valores.</b> P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}.</p>
      <p><b>Um valor a partir de um percentil.</b> O percentil ${Math.round(M.CALC.pct * 100)} tem área ${M.CALC.pct.toFixed(2)} à sua esquerda, em <i>z</i> = ${zP.toFixed(3)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>Mostre a resolução como a prova pede: nomeie a distribuição e seus parâmetros, marque o limite e a área desejada (um esboço), dê o escore z ou o comando da calculadora com as entradas identificadas (normalcdf: lower ${M.CALC.between[0]}, upper ${M.CALC.between[1]}, μ = ${H.mu}, σ = ${H.sigma}) e responda no contexto.</p>
    `,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "Área é proporção",
  },
  {
    kicker: '1.10', title: "Um modelo normal é razoável?", sub: "verificando a normalidade dos dados",
    body: `
      <p class="lede">Antes de usar um modelo normal para dados, verifique se os dados parecem normais. Muitas distribuições reais não são.</p>
      <p><b>Faça o gráfico dos dados.</b> Um modelo normal exige um gráfico de pontos ou histograma aproximadamente simétrico e unimodal, sem outliers.</p>
      <p><b>Verifique a regra empírica.</b> Conte os valores a até 1, 2 e 3 desvios padrão da média. As alturas dão ${M.WITHIN.map(w => pc(w, 1)).join(', ')}, próximo de 68, 95, 99.7.</p>
      <p><b>Observe um gráfico de probabilidade normal.</b> Cada valor é marcado contra o escore z que teria se os dados fossem exatamente normais. Dados normais ficam próximos de uma reta, como as alturas. Dados assimétricos se curvam: os tempos de deslocamento sobem em curva à direita, a longa cauda direita.</p>
      <p>A regra empírica sozinha pode enganar. ${pc(within(1), 1)} dos tempos de deslocamento estão a até um DP da média, próximo de 68%. Mas <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)} minutos, um tempo impossível: um modelo normal colocaria cerca de ${pc(M.normCdf(-2), 1)} dos deslocamentos abaixo dele. Quando a média está a menos de dois DP acima de um piso de 0, suspeite de assimetria à direita.</p>
    `,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "Reta ou curva?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `Um gráfico de pontos: um ponto por aluno, empilhados onde os valores se repetem. Todos os valores são mantidos, então nada se perde; funciona melhor com conjuntos de dados pequenos.`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `Um indivíduo: uma linha do conjunto de dados. As respostas deste aluno são um valor de cada variável.`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `Um histograma: os tempos contados em classes de ${M.BIN.w} minutos. A altura da barra é a contagem; as barras se tocam, porque o tempo é contínuo. Assimétrico à direita, com uma lacuna e um deslocamento muito longo.`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b} min`, `${b.n}`]) },
  ogive: { text: "A frequência relativa acumulada: na extremidade direita de cada classe, a proporção de alunos abaixo dela. Onde cruza 0.5 está a mediana; qualquer altura é um percentil.",
    facts: () => [["mediana, lida em 0.5", `${M.OGIVE_MED} min`], [`abaixo de ${M.PCT.t} min`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "Os mesmos 40 alunos, coloridos conforme o meio de transporte. Na reta numérica mostram o tempo (quantitativo); separados em colunas mostram o meio de transporte (categórico).",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "Uma tabela de frequências: a contagem em cada categoria e essa contagem como proporção do total de 40.", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "Um gráfico de barras de frequências relativas. As barras ficam separadas: não há escala entre as categorias.", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "Um gráfico de pizza: o ângulo de cada fatia é sua frequência relativa × 360°. Só para partes de um mesmo todo.", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "Aproximadamente simétrica: alturas de mulheres. As metades esquerda e direita são quase um espelho da outra, então a média e a mediana ficam próximas.", facts: shapeFacts('sym') },
  right: { text: "Assimétrica à direita: os tempos de deslocamento da turma. A maioria é curta; uma longa cauda se estende à direita, com uma lacuna e um outlier. A média é puxada para a cauda.", facts: shapeFacts('right') },
  left: { text: "Assimétrica à esquerda: notas de um teste fácil. A maioria é alta; uma cauda segue para as notas baixas, e a média fica abaixo da mediana.", facts: shapeFacts('left') },
  bi: { text: "Bimodal: o tempo entre erupções de um gêiser. Dois picos, muitas vezes sinal de dois tipos de indivíduos misturados (erupções curtas e longas).", facts: shapeFacts('bi') },
  nine: { text: "Nove tempos de deslocamento em uma barra. O vermelho desliza para fora e volta; os outros ficam parados.", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["valor móvel", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "A média é o ponto em que a barra se equilibra. Um único valor distante a move bastante: a média não é resistente.", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "A mediana: o valor do meio dos nove em ordem. Mover o maior valor não a move: é resistente.", facts: () => [['median', `${M.NINE_MED} min`], ["valores abaixo / acima", '4 / 4']] },
  values: { text: "Os nove valores, um por linha, e sua média (a linha preta).", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "Cada desvio x − x̄. Os negativos e os positivos se cancelam exatamente, então os desvios são elevados ao quadrado antes de serem promediados (dividindo por n − 1).",
    facts: () => [["soma dos desvios", '0'], ["soma dos quadrados", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "Um desvio padrão de cada lado da média: uma distância típica de um valor à média.", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "Dez máximas diárias como registradas, em °C.", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "Os mesmos dez dias a caminho de °F: primeiro cada valor × 1.8, depois + 32.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["× agora", U.k.toFixed(2)], ["+ agora", U.a.toFixed(1)]]; } },
  meanSd: { text: "A média (linha) e um DP de cada lado (barra). Multiplicar estica ambos; somar desloca a média e deixa o DP igual.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "Os tempos de deslocamento da turma, sob o seu boxplot.", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')} minutos: mais de 1.5 × AIQ acima de Q3. É marcado separadamente, e o bigode para antes dele.`, facts: () => [["limite superior", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "O resumo de cinco números desenhado: cada seção contém cerca de um quarto dos alunos. Um bigode direito mais longo e uma mediana perto de Q1: assimétrica à direita.", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "As cercas, 1.5 × AIQ além dos quartis. Só a superior está na escala; a inferior fica abaixo de zero.", facts: () => [["cerca inferior", f(M.FENCE.lo)], ["limite superior", f(M.FENCE.hi)]] },
  bus: { text: "Deslocamentos de quem vai de ônibus: aproximadamente simétricos, sem outliers.", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "Deslocamentos de quem vai de carro: assimétricos à direita, com um outlier.", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "As duas medianas, na mesma escala: a comparação dos centros, em minutos.", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `${H.n} alturas de mulheres, em escala para que a área total das barras seja 1, para ficar sob uma curva de densidade.`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `A densidade normal N(${H.mu}, ${H.sigma}): simétrica em torno de μ, com pontos de inflexão em μ ± σ e área total 1.`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "A área a até k desvios padrão da média: a mesma em toda distribuição normal.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["alturas dentro de", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `O mesmo modelo, N(${H.mu}, ${H.sigma}).`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "A área à esquerda de x: a proporção de mulheres mais baixas que x, e o percentil de x.", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "Alturas contra seus escores z esperados: próximas de uma reta, então um modelo normal é razoável.", facts: () => [["dentro de 1, 2, 3 DP", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "Tempos de deslocamento contra seus escores z esperados: os pontos se curvam para cima à direita. Assimétrico à direita; não normal.", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["menor tempo", `${F.min} min`]] },
};
