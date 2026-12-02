// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => x < 0.01 ? x.toFixed(4) : x.toFixed(3);
const O = M.ONE, F = M.FILL, PD = M.PD, W = M.WRONG, TT = M.TT, A = TT.A, B = TT.B;
const xb = String.raw`\bar{x}`;
const row = (vals, n = 1) => vals.map(v => `<td>${f(v, n)}</td>`).join('');
const FILL_ROWS = [M.FILLD.slice(0, 8), M.FILLD.slice(8)];
const nOut = M.COND_OUT.length;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Inferência para médias", sub: "Procedimentos t para μ",
    body: `
      <p class="lede">Uma média amostral é uma boa estimativa da média populacional, mas só uma estimativa. A inferência para médias diz quão boa ela é, usando apenas a amostra.</p>
      <p>A figura é uma simulação, então, desta vez, a verdade é conhecida: uma população com média <i>μ</i> = ${M.CAP.mu} e desvio padrão ${M.CAP.sigma}. Repetidamente, sorteia-se uma amostra aleatória de ${M.CAP.n} e, só a partir de cada amostra, constrói-se um intervalo, <i>x̄</i> ± <i>t</i>*·<i>s</i>/√<i>n</i>.</p>
      <p>Os intervalos se movem junto com suas amostras. ${M.CAP_HITS} desses ${M.CAP.reps} capturam <i>μ</i>; o que erra é vermelho. A longo prazo, ${M.CAP.C * 100}% deles a capturam, e é isso que significa “95% de confiança”.</p>
      <p>Neste capítulo: por que <i>t</i> e não <i>z</i> (7.1); intervalos de confiança e testes de significância para uma média (7.2–7.5), incluindo dados pareados; o mesmo para a diferença de duas médias (7.6–7.9); e como escolher um procedimento (7.10).</p>`,
    cam: { target: [ST.cap + 0.3, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'intervals', look: {}, scene: 'cap',
    fig: "Vinte amostras, vinte intervalos",
  },
  {
    kicker: '7.1', title: "As distribuições t", sub: "devo me preocupar com o erro?",
    body: `
      <p class="lede">Para padronizar <i>x̄</i> precisamos de <i>σ</i>, que quase nunca conhecemos. Colocar o <i>s</i> da amostra no lugar dele dá uma estatística que varia mais que <i>z</i>: ela tem uma <b>distribuição <i>t</i></b>.</p>
      <p>Para uma amostra aleatória, <i>x̄</i> tem média <i>μ</i> e desvio padrão <i>σ</i>/√<i>n</i>. Com <i>s</i> no lugar de <i>σ</i>, o <b>erro padrão</b> de <i>x̄</i> é <i>s</i>/√<i>n</i>, e</p>
      <div class="eq">${tex(String.raw`t = \frac{${xb} - \mu}{s/\sqrt{n}}, \qquad df = n - 1`)}</div>
      <p><i>s</i> também muda de amostra para amostra e, em uma amostra pequena, costuma ser pequeno demais; por isso <i>t</i> cai longe de 0 com mais frequência do que <i>z</i> cairia. Uma distribuição <i>t</i> é centrada em 0, simétrica e em forma de sino, com <b>caudas mais pesadas</b> que a normal padrão. Seus <b>graus de liberdade</b> definem sua forma: quando <i>df</i> cresce, <i>s</i> estima <i>σ</i> melhor e a curva se aproxima da normal.</p>
      <table class="data">
        <tr><th><i>df</i></th>${M.TTABLE.map(([d]) => `<td>${d}</td>`).join('')}<td>∞ (<i>z</i>)</td></tr>
        <tr><th><i>t</i>* para 95%</th>${M.TTABLE.map(([, t]) => `<td>${t.toFixed(3)}</td>`).join('')}<td>${M.Z95.toFixed(3)}</td></tr>
      </table>
      <p>Na figura: com <i>df</i> = 4, P(|<i>t</i>| > ${M.TD.beyond}) = ${M.tailBeyond(M.TD.beyond, 4).toFixed(3)}, contra ${M.normBeyond(M.TD.beyond).toFixed(3)} para <i>z</i>. Se usarmos <i>z</i>* = ${M.Z95.toFixed(2)} com uma amostra pequena, os intervalos saem estreitos demais: eles capturam <i>μ</i> com menos frequência do que afirmam. O <i>t</i>* corrige isso.</p>
      <p><b>O erro é sempre possível.</b> Um intervalo pode não conter <i>μ</i>; um teste pode rejeitar uma hipótese nula verdadeira (erro do Tipo I) ou deixar de rejeitar uma falsa (Tipo II). Os métodos dizem com que frequência isso ocorre, nunca se ocorreu desta vez.</p>`,
    cam: { target: [ST.tdist, 0.1, 0], az: 0, el: 3, dist: 34 }, lit: 'tails', look: {}, scene: 'tdist',
    fig: "Caudas mais pesadas que a normal",
  },
  {
    kicker: '7.2', title: "Um intervalo de confiança para μ", sub: "estatística ± (valor crítico)(erro padrão)",
    body: `
      <p class="lede">Um <b>intervalo <i>t</i> para uma amostra</b> estima a média populacional <i>μ</i> a partir de uma amostra aleatória.</p>
      <p>Uma máquina de café é regulada para servir ${F.mu0} mL. Uma amostra aleatória de ${F.n} copos (mL):</p>
      <table class="data">${FILL_ROWS.map(r => `<tr>${row(r)}</tr>`).join('')}</table>
      <p><i>x̄</i> = ${f(O.xbar)} mL, <i>s</i> = ${f(O.s)} mL. Com <i>df</i> = ${O.df}, <i>t</i>* = ${O.ts.toFixed(3)} para 95% de confiança.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${xb} \pm t^*\frac{s}{\sqrt{n}} &= ${f(O.xbar)} \pm ${O.ts.toFixed(3)}\cdot\frac{${f(O.s)}}{\sqrt{${F.n}}} \\ &= ${f(O.xbar)} \pm ${f(O.me)} \\ &= (${f(O.lo)},\ ${f(O.hi)})\ \text{mL}\end{aligned}`)}</div>
      <p>Na figura, a bola azul é <i>x̄</i>, a haste escura é um erro padrão para cada lado e a haste vermelha é o intervalo inteiro: <i>t</i>* erros padrão para cada lado.</p>
      <p><b>Interprete no contexto:</b> temos 95% de confiança de que o intervalo de ${f(O.lo)} a ${f(O.hi)} mL captura o volume médio verdadeiro de todos os copos que esta máquina serve.</p>
      <p>A <b>margem de erro</b>, <i>t</i>*·<i>s</i>/√<i>n</i>, cresce com o nível de confiança (90%: ±${f(M.ONE90.me)}; 99%: ±${f(M.ONE99.me)}) e diminui quando <i>n</i> cresce, como 1/√<i>n</i>: com quatro vezes a amostra, a margem cai pela metade.</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'ci1', look: {}, scene: 'one',
    fig: "x̄ ± t* erros-padrão",
  },
  {
    kicker: '7.2', title: "Verificando as condições", sub: "aleatoriedade, 10% e distribuição normal ou amostra grande",
    body: `
      <p class="lede">Um intervalo ou teste <i>t</i> só é confiável quando três condições são satisfeitas. Enuncie cada uma, no contexto, antes de calcular.</p>
      <p><b>Aleatoriedade.</b> Os dados vêm de uma amostra aleatória ou de um experimento aleatorizado.</p>
      <p><b>10%.</b> Na amostragem sem reposição, <i>n</i> ≤ 10% da população, de modo que as observações sejam quase independentes.</p>
      <p><b>Normalidade/amostra grande.</b> A população é aproximadamente normal, ou <i>n</i> ≥ 30. Se <i>n</i> < 30 e a forma da população é desconhecida, faça um gráfico da amostra: não pode haver assimetria forte nem valores atípicos.</p>
      <p>A figura mostra três amostras na mesma escala.</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th>a amostra</th><th>Normal/grande?</th></tr>
        <tr><td>A</td><td>${M.COND.A.length}</td><td>aproximadamente simétrica, sem valores atípicos</td><td>sim</td></tr>
        <tr><td>B</td><td>${M.COND.B.length}</td><td>fortemente assimétrica à direita, ${nOut} valor atípico</td><td>não</td></tr>
        <tr><td>C</td><td>${M.COND.C.length}</td><td>assimétrica à direita</td><td>sim, <i>n</i> ≥ 30</td></tr>
      </table>
      <p>Em B, <i>Q</i><sub>1</sub> = ${f(M.COND_5.q1)} e <i>Q</i><sub>3</sub> = ${f(M.COND_5.q3)}, então qualquer valor acima de ${f(M.COND_5.q3)} + 1.5(${f(M.COND_F.iqr)}) = ${f(M.COND_F.hi)} é atípico: ${M.COND_OUT.map(v => f(v, 1)).join(', ')} é. Com apenas ${M.COND.B.length} valores, <i>x̄</i> e <i>s</i> são puxados por ele, e o procedimento <i>t</i> não é seguro. C também é assimétrica, mas com ${M.COND.C.length} valores o teorema central do limite deixa a distribuição amostral de <i>x̄</i> próxima da normal.</p>
      <p>Para os copos de café, ${F.n} < 30, mas o gráfico de pontos não mostra assimetria forte nem valores atípicos, então o intervalo de 7.2 é válido.</p>`,
    cam: { target: [ST.cond, 0.5, 0], az: 0, el: 3, dist: 32 }, lit: 'skewed', look: {}, scene: 'cond',
    fig: "Qual amostra o t consegue tratar?",
  },
  {
    kicker: '7.3', title: "Justificando uma afirmação com um intervalo", sub: "os valores plausíveis de μ",
    body: `
      <p class="lede">Um intervalo de confiança dá os valores plausíveis de <i>μ</i>. Um valor afirmado fora dele não é plausível; um valor dentro dele é plausível, mas não está provado.</p>
      <p>O fabricante da máquina afirma que ela serve ${F.mu0} mL em média. O intervalo de 95%, de ${f(O.lo)} a ${f(O.hi)} mL, não contém ${F.mu0} (a reta azul). Todos os valores plausíveis estão abaixo dele: o intervalo dá evidência convincente de que a máquina serve menos de ${F.mu0} mL em média.</p>
      <p>Com 99% de confiança, o intervalo vai de ${f(M.ONE99.lo)} a ${f(M.ONE99.hi)} mL. Esse sim contém ${F.mu0}, então, nesse nível, a afirmação é plausível. Mais confiança significa um intervalo mais largo e menos valores descartados.</p>
      <p><b>O que significa “95% de confiança”.</b> O método captura <i>μ</i> em 95% de todas as amostras aleatórias possíveis, como na figura de abertura. Este intervalo específico captura <i>μ</i> ou não captura; não sabemos qual.</p>
      <p><b>Erros comuns.</b></p>
      <ul>
        <li>“Há 95% de probabilidade de que <i>μ</i> esteja entre ${f(O.lo)} e ${f(O.hi)}.” Não: <i>μ</i> é fixo; a probabilidade pertence ao método.</li>
        <li>“95% dos copos contêm entre ${f(O.lo)} e ${f(O.hi)} mL.” Não: o intervalo é para a <i>média</i>, não para copos individuais, que variam muito mais.</li>
        <li>“250 está no intervalo de 99%, então a média é 250.” Não: é apenas um de muitos valores plausíveis.</li>
      </ul>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'mu0', look: {}, scene: 'one',
    fig: "250 é uma média plausível?",
  },
  {
    kicker: '7.4', title: "Montando um teste para μ", sub: "hipóteses sobre uma média populacional",
    body: `
      <p class="lede">Um <b>teste <i>t</i> para uma amostra</b> pergunta se uma amostra dá evidência convincente contra um valor afirmado <i>μ</i><sub>0</sub> para a média populacional.</p>
      <p>Um inspetor de qualidade verifica se a máquina está fora do alvo, em qualquer direção:</p>
      <div class="eq">${tex(String.raw`H_0\!: \mu = ${F.mu0} \qquad H_a\!: \mu \ne ${F.mu0}`)}</div>
      <p>em que <i>μ</i> é o volume médio verdadeiro, em mL, de todos os copos que a máquina serve. As hipóteses são sobre o parâmetro <i>μ</i>, nunca sobre <i>x̄</i>, e são escolhidas antes de olhar os dados. Se só importasse servir de menos, <i>H</i><sub>a</sub>: <i>μ</i> < ${F.mu0} seria unilateral.</p>
      <p>O nível de significância, <i>α</i> = 0.05, também é escolhido antes: é a probabilidade de um erro do Tipo I, rejeitar <i>H</i><sub>0</sub> quando ela é verdadeira.</p>
      <p>As condições são as do intervalo: uma amostra aleatória; ${F.n} copos é menos de 10% de todos os copos servidos; nenhuma assimetria forte ou valor atípico na amostra, já que ${F.n} < 30.</p>
      <p>A pergunta que o teste responde: a média amostral, ${f(O.xbar)} mL (azul), está abaixo de ${F.mu0}. Está abaixo o suficiente, contado em erros padrão, para que o acaso seja uma explicação improvável?</p>`,
    cam: { target: [ST.one - 5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'xbar1', look: {}, scene: 'one',
    fig: "Quão longe x̄ está de 250?",
  },
  {
    kicker: '7.5', title: "Realizando um teste para μ", sub: "a estatística t e seu valor-p",
    body: `
      <p class="lede">A estatística de teste conta quantos erros padrão <i>x̄</i> está de <i>μ</i><sub>0</sub>. O <b>valor-p</b> é a chance de um resultado pelo menos tão extremo se <i>H</i><sub>0</sub> fosse verdadeira.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb} - \mu_0}{s/\sqrt{n}} = \frac{${f(O.xbar)} - ${F.mu0}}{${f(O.s)}/\sqrt{${F.n}}} \\ &= ${f(M.T1)}, \quad df = ${O.df}\end{aligned}`)}</div>
      <p>Para <i>H</i><sub>a</sub>: <i>μ</i> ≠ ${F.mu0}, as duas caudas contam (vermelho): valor-p = 2P(<i>t</i> ≤ ${f(M.T1)}) = ${p3(M.P1)}.</p>
      <p><b>Conclua no contexto.</b> Como ${p3(M.P1)} < <i>α</i> = 0.05, rejeitamos <i>H</i><sub>0</sub>. Há evidência convincente de que o volume médio verdadeiro de todos os copos que esta máquina serve não é ${F.mu0} mL.</p>
      <p><b>Interprete o valor-p:</b> supondo que a média verdadeira seja ${F.mu0} mL, há probabilidade ${p3(M.P1)} de obter uma média amostral pelo menos tão distante de ${F.mu0} quanto ${f(O.xbar)} mL, em qualquer direção, apenas por acaso, em uma amostra aleatória de ${F.n} copos.</p>
      <p>O teste concorda com o intervalo de 95% de 7.3, que deixou ${F.mu0} de fora: um teste bilateral com <i>α</i> = 0.05 rejeita exatamente os valores que um intervalo de 95% deixa de fora. Com <i>α</i> = 0.01 não rejeitaríamos, pois ${F.mu0} está no intervalo de 99%.</p>
      <p>Não rejeitar nunca mostra que <i>H</i><sub>0</sub> é verdadeira; só diz que a evidência não é convincente.</p>`,
    cam: { target: [ST.one + 5.5, 0.4, 0], az: 0, el: 3, dist: 30 }, lit: 'pval1', look: {}, scene: 'one',
    fig: "O valor-p: as duas caudas",
  },
  {
    kicker: '7.5', title: "Dados pareados", sub: "uma amostra de diferenças",
    body: `
      <p class="lede">Quando cada indivíduo é medido duas vezes, ou os indivíduos formam pares emparelhados, analise as <b>diferenças</b>: elas formam uma única amostra, e os procedimentos <i>t</i> para uma amostra se aplicam a elas.</p>
      <p>${M.PAIR.n} estudantes escolhidos ao acaso fazem um teste de velocidade de leitura (palavras por minuto) antes e depois de um curso curto. Na figura, cada estudante é uma barra que liga o antes (cinza) ao depois (preto). As barras deslizam para começar em 0, e seus comprimentos são as diferenças <i>d</i> = depois − antes:</p>
      <table class="data">
        <tr><th>antes</th>${M.BEFORE.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th>depois</th>${M.AFTER.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><th><i>d</i></th>${M.DIFF.map(v => `<td>${f(v, 0)}</td>`).join('')}</tr>
      </table>
      <p><i>x̄</i><sub><i>d</i></sub> = ${f(PD.xbar)}, <i>s</i><sub><i>d</i></sub> = ${f(PD.s)}. Teste <i>H</i><sub>0</sub>: <i>μ</i><sub><i>d</i></sub> = 0 contra <i>H</i><sub>a</sub>: <i>μ</i><sub><i>d</i></sub> > 0, em que <i>μ</i><sub><i>d</i></sub> é o verdadeiro ganho médio dos estudantes como estes.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${xb}_d - 0}{s_d/\sqrt{n}} = \frac{${f(PD.xbar)}}{${f(PD.s)}/\sqrt{${PD.n}}} \\ &= ${f(M.T_PAIR)}, \quad df = ${PD.df}\end{aligned}`)}</div>
      <p>valor p = ${p3(M.P_PAIR)}: há evidência convincente de que o curso aumenta a velocidade média de leitura. O intervalo de 95% para <i>μ</i><sub><i>d</i></sub> vai de ${f(PD.lo)} a ${f(PD.hi)} palavras por minuto (vermelho).</p>
      <p>As condições são verificadas nas diferenças: uma amostra aleatória, ${PD.n} < 10% de todos os estudantes desse tipo e, como ${PD.n} < 30, um gráfico de pontos das diferenças sem assimetria forte nem valores discrepantes.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'diffs', look: {}, scene: 'paired',
    fig: "Pares viram diferenças",
  },
  {
    kicker: '7.6', title: "Um intervalo de confiança para μ₁ − μ₂", sub: "duas amostras independentes",
    body: `
      <p class="lede">Para comparar as médias de duas populações (ou dois tratamentos), use o <b>intervalo <i>t</i> para duas amostras</b> para <i>μ</i><sub>1</sub> − <i>μ</i><sub>2</sub>.</p>
      <p>Um avaliador testa amostras aleatórias de duas marcas de pilha na mesma lanterna (horas de luz):</p>
      <table class="data">
        <tr><th></th><th><i>n</i></th><th><i>x̄</i> (h)</th><th><i>s</i> (h)</th></tr>
        <tr><td>marca A</td><td>${A.n}</td><td>${f(A.xbar)}</td><td>${f(A.s)}</td></tr>
        <tr><td>marca B</td><td>${B.n}</td><td>${f(B.xbar)}</td><td>${f(B.s)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}SE &= \sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}} \\ &= \sqrt{\frac{${f(A.s)}^2}{${A.n}} + \frac{${f(B.s)}^2}{${B.n}}} = ${TT.se.toFixed(3)} \\[4pt] &(${xb}_1 - ${xb}_2) \pm t^*\,SE \\ &= ${f(TT.d)} \pm ${TT.ts.toFixed(3)}(${TT.se.toFixed(3)}) \\ &= (${f(TT.lo)},\ ${f(TT.hi)})\ \text{h}\end{aligned}`)}</div>
      <p><b>Graus de liberdade.</b> A tecnologia usa uma fórmula que aqui dá <i>df</i> = ${TT.df.toFixed(1)}, portanto <i>t</i>* = ${TT.ts.toFixed(3)}. Sem ela, a escolha conservadora é o menor <i>n</i> − 1 = ${TT.dfc}, <i>t</i>* = ${TT.tsc.toFixed(3)}: um intervalo um pouco mais largo, (${f(M.CI_C[0])}, ${f(M.CI_C[1])}). Diga qual você usou.</p>
      <p><b>Condições:</b> duas amostras aleatórias independentes (ou dois grupos formados por atribuição aleatória); cada <i>n</i> ≤ 10% de sua população; cada <i>n</i> ≥ 30, ou nenhuma das amostras mostra assimetria forte nem valores discrepantes.</p>
      <p><b>Interprete:</b> temos 95% de confiança de que o intervalo de ${f(TT.lo)} a ${f(TT.hi)} horas contém a verdadeira diferença entre as durações médias das pilhas, marca A menos marca B.</p>`,
    cam: { target: [ST.two - 4, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'diffCI', look: {}, scene: 'two',
    fig: "Duas amostras, uma diferença",
  },
  {
    kicker: '7.7', title: "Justificando uma afirmação sobre μ₁ − μ₂", sub: "onde o 0 se encaixa?",
    body: `
      <p class="lede">Para uma diferença de médias, o valor a procurar geralmente é 0: nenhuma diferença. Se 0 está fora do intervalo, o intervalo dá evidência convincente de uma diferença.</p>
      <p><b>Afirmação 1: a marca A dura mais, em média.</b> Todos os valores de ${f(TT.lo)} a ${f(TT.hi)} horas são positivos, então 0 não é plausível: há evidência convincente de que <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, isto é, de que a marca A dura mais, em média.</p>
      <p><b>Afirmação 2: a marca A dura pelo menos ${M.TWO.claim} horas a mais, em média.</b> ${M.TWO.claim} está dentro do intervalo, então é plausível, mas também são plausíveis valores bem abaixo dele, até ${f(TT.lo)}. O intervalo não dá evidência convincente a favor dessa afirmação (nem contra).</p>
      <p>Leia o sinal junto com a ordem da subtração. A − B de ${f(TT.lo)} a ${f(TT.hi)} é o mesmo que B − A de ${f(-TT.hi)} a ${f(-TT.lo)}.</p>
      <p>A conclusão é sobre as médias das populações amostradas. Se os dados viessem de um experimento aleatorizado, seria também sobre causa e efeito; de amostras aleatórias, não é.</p>`,
    cam: { target: [ST.two - 4, -0.8, 0], az: 0, el: 3, dist: 27 }, lit: 'claims2', look: {}, scene: 'two',
    fig: "0 está fora; 2 está dentro",
  },
  {
    kicker: '7.8', title: "Montando um teste para μ₁ − μ₂", sub: "pareado ou duas amostras?",
    body: `
      <p class="lede">Primeiro, decida como os dados foram produzidos. Duas medidas em cada indivíduo, ou pares emparelhados, pedem um <b>teste <i>t</i> pareado</b> nas diferenças; dois grupos independentes pedem um <b>teste <i>t</i> para duas amostras</b>.</p>
      <p>Para dois grupos independentes:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&H_0\!: \mu_1 - \mu_2 = 0 \\ &H_a\!: \mu_1 - \mu_2 > 0,\ < 0 \text{ or } \ne 0\end{aligned}`)}</div>
      <p>definindo <i>μ</i><sub>1</sub> e <i>μ</i><sub>2</sub> no contexto e dizendo qual é subtraída de qual. Para pares, o parâmetro é a única diferença média <i>μ</i><sub><i>d</i></sub>.</p>
      <p><b>Por que importa.</b> As velocidades de leitura de 7.5, tratadas erradamente como duas amostras independentes:</p>
      <table class="data">
        <tr><th></th><th><i>SE</i></th><th><i>t</i></th><th>valor p</th></tr>
        <tr><td>pareado (certo)</td><td>${f(PD.se)}</td><td>${f(M.T_PAIR)}</td><td>${p3(M.P_PAIR)}</td></tr>
        <tr><td>duas amostras (errado)</td><td>${f(W.se)}</td><td>${f(M.T_WRONG)}</td><td>${p3(M.P_WRONG)}</td></tr>
      </table>
      <p>Mesmas médias, mesma diferença ${f(W.d)}. Mas os estudantes diferem uns dos outros muito mais (<i>s</i> ≈ ${f(W.B.s, 0)} palavras por minuto) do que qualquer estudante muda (<i>s</i><sub><i>d</i></sub> = ${f(PD.s)}). A análise de duas amostras conta toda essa variação entre estudantes como ruído; o emparelhamento a elimina. Na figura, o intervalo azul é a análise errada e o vermelho, a certa.</p>
      <p>O procedimento de duas amostras também exige que os grupos sejam independentes, e as notas de antes e depois de um mesmo estudante não são.</p>`,
    cam: { target: [ST.paired - 0.3, 0.7, 0], az: 0, el: 3, dist: 48 }, lit: 'twoCI', look: {}, scene: 'paired',
    fig: "Os mesmos dados, duas análises",
  },
  {
    kicker: '7.9', title: "Realizando um teste para μ₁ − μ₂", sub: "o teste t para duas amostras",
    body: `
      <p class="lede">A estatística de teste é a diferença das médias amostrais, menos seu valor sob <i>H</i><sub>0</sub>, contada em erros padrão.</p>
      <p>O avaliador de 7.6 perguntou de antemão se a marca A dura mais. <i>H</i><sub>0</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> = 0, <i>H</i><sub>a</sub>: <i>μ</i><sub>A</sub> − <i>μ</i><sub>B</sub> > 0, em que cada <i>μ</i> é a verdadeira duração média daquela marca nesta lanterna, com <i>α</i> = 0.05.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{(${xb}_A - ${xb}_B) - 0}{\sqrt{\dfrac{s_A^2}{n_A} + \dfrac{s_B^2}{n_B}}} \\ &= \frac{${f(A.xbar)} - ${f(B.xbar)}}{${TT.se.toFixed(3)}} = ${f(M.T2)}\end{aligned}`)}</div>
      <p>Com <i>df</i> = ${TT.df.toFixed(1)} (tecnologia), o valor p é P(<i>t</i> ≥ ${f(M.T2)}) = ${p3(M.P2)}, a cauda vermelha (ampliada no canto); com o <i>df</i> = ${TT.dfc} conservador, é ${p3(M.P2C)}. De qualquer forma, é menor que 0.05.</p>
      <p><b>Conclua:</b> rejeite <i>H</i><sub>0</sub>. Há evidência convincente de que as pilhas da marca A duram mais, em média, que as da marca B nesta lanterna.</p>
      <p>Não combine (agrupe) os dois desvios padrão: o curso AP usa o erro padrão não combinado acima. E não faça dois testes de uma amostra para compará-los: a pergunta é sobre a diferença, então o procedimento também deve ser.</p>`,
    cam: { target: [ST.two + 7, 0.6, 0], az: 0, el: 3, dist: 28 }, lit: 'pval2', look: {}, scene: 'two',
    fig: "A dura mais?",
  },
  {
    kicker: '7.10', title: "Escolhendo um procedimento", sub: "escolher, executar e comunicar",
    body: `
      <p class="lede">Grande parte do trabalho está na escolha. Pergunte, em ordem: que tipo de parâmetro, quantas amostras, e estimar ou testar?</p>
      <p><b>Média ou proporção?</b> Dados quantitativos (uma medida para cada indivíduo) levam a uma média <i>μ</i> e a <i>t</i>. Dados categóricos (sim ou não) levam a uma proporção <i>p</i> e a <i>z</i> (Capítulo 6). Médias usam <i>t</i> porque <i>σ</i> é estimado por <i>s</i>.</p>
      <p><b>Uma amostra, pareada ou duas amostras?</b> Dados pareados são uma amostra de diferenças. Duas amostras independentes, ou dois grupos de tratamento, usam os procedimentos de duas amostras.</p>
      <p><b>Intervalo ou teste?</b> “Estime” ou “quanto” pede um intervalo; “há evidência convincente” pede um teste.</p>
      <table class="data">
        <tr><th>procedimento</th><th>erro padrão</th><th><i>df</i></th></tr>
        <tr><td><i>t</i> para uma amostra</td><td><i>s</i>/√<i>n</i></td><td><i>n</i> − 1</td></tr>
        <tr><td><i>t</i> pareado</td><td><i>s</i><sub><i>d</i></sub>/√<i>n</i></td><td><i>n</i> − 1 (pares)</td></tr>
        <tr><td><i>t</i> para duas amostras</td><td>√(<i>s</i><sub>1</sub><sup>2</sup>/<i>n</i><sub>1</sub> + <i>s</i><sub>2</sub><sup>2</sup>/<i>n</i><sub>2</sub>)</td><td>tecnologia, ou o menor <i>n</i> − 1</td></tr>
      </table>
      <p><b>Depois comunique</b>, em quatro passos: <b>Declare</b> o parâmetro e as hipóteses (ou o nível de confiança) no contexto; <b>Planeje</b>: nomeie o procedimento e verifique aleatoriedade, 10% e amostra normal/grande; <b>Faça</b>: a estatística, <i>df</i> e valor p ou intervalo; <b>Conclua</b> no contexto, ligado a <i>α</i>, sem afirmar mais do que o planejamento permite.</p>`,
    cam: { target: [ST.choose + 0.6, 1.6, 0], az: 0, el: 3, dist: 45 }, lit: 'path', look: {}, scene: 'choose',
    fig: "Qual procedimento?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cap = s => M.capAt(M.clk(s, 'cap'));
const df = s => M.dfAt(M.clk(s, 'tdist'));
export const PLATES = {
  pop: { text: `A população, conhecida só porque isto é uma simulação: normal, média ${M.CAP.mu}, desvio padrão ${M.CAP.sigma}. Na vida real, é o que não podemos ver.`, facts: () => [['μ', `${M.CAP.mu}`], ['σ', `${M.CAP.sigma}`]] },
  sample0: { text: `Uma amostra aleatória de ${M.CAP.n} da população e sua média x̄ (azul). Cada nova amostra tem um x̄ diferente e um s diferente.`,
    facts: s => { const a = cap(s), c = M.CAPS[Math.min(a.k, M.CAP.reps - 1)]; return [['sample', `${Math.min(a.k, M.CAP.reps - 1) + 1}`], ['x̄', f(c.xbar)], ['s', f(c.s)]]; } },
  intervals: { text: `Um intervalo t de 95% por amostra, x̄ ± t*·s/√n com t* = ${M.CAPS[0].ts.toFixed(3)} (df = ${M.CAP.n - 1}). Os pretos capturam μ, os vermelhos não. Ao longo de muitas amostras, 95% o capturam.`,
    facts: s => { const a = cap(s), hit = M.CAPS.slice(0, a.done).filter(c => c.hit).length; return [['intervals', `${a.done}`], ["captura μ", `${hit}`], ['miss', `${a.done - hit}`]]; } },
  mu: { text: "A média populacional μ, o parâmetro que todos os intervalos tentam capturar. Ela não se move; os intervalos, sim.", facts: () => [['μ', `${M.CAP.mu}`]] },
  normal: { text: "A curva normal padrão: a distribuição de z = (x̄ − μ)/(σ/√n), quando σ é conhecido.", facts: () => [['P(|z| > 2)', M.normBeyond(2).toFixed(3)], ["z* (95%)", M.Z95.toFixed(3)]] },
  tcurve: { text: "A distribuição t com os graus de liberdade atuais: centrada em 0, simétrica, com caudas mais pesadas que a normal. Conforme df cresce, ela se aproxima da normal.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ['P(|t| > 2)', M.tailBeyond(2, d).toFixed(3)]]; } },
  tails: { text: "Os 5% externos: além de ±t*. Com poucos graus de liberdade, t* fica bem longe; conforme df cresce, ele se aproxima de z* = 1.96.",
    facts: s => { const d = df(s); return [['df', d < 10 ? d.toFixed(1) : d.toFixed(0)], ["t* (95%)", M.tStarOf(d).toFixed(3)], ['z*', M.Z95.toFixed(3)]]; } },
  symm: { text: `Amostra A: ${M.COND.A.length} valores, aproximadamente simétricos, sem valores discrepantes. Pequena, mas os procedimentos t são seguros.`, facts: () => [['n', `${M.COND.A.length}`], ['Normal/Large', 'met']] },
  skewed: { text: `Amostra B: apenas ${M.COND.B.length} valores, fortemente assimétrica à direita, com um valor atípico (em vermelho) além de Q₃ + 1.5·IQR. A condição de normalidade/amostra grande não é satisfeita: não use t.`,
    facts: () => [["Q₁, Q₃", `${f(M.COND_5.q1)}, ${f(M.COND_5.q3)}`], ["limite superior", f(M.COND_F.hi)], ['outlier', M.COND_OUT.map(v => f(v, 1)).join(', ')]] },
  large: { text: `Amostra C: também assimétrica à direita, mas n = ${M.COND.C.length} ≥ 30, então a distribuição amostral de x̄ é aproximadamente normal (teorema central do limite).`, facts: () => [['n', `${M.COND.C.length}`], ['Normal/Large', 'met']] },
  sample1: { text: `${F.n} copos da máquina, escolhidos ao acaso: os volumes em mL.`, facts: () => [['n', `${F.n}`], ['x̄', `${f(O.xbar)} mL`], ['s', `${f(O.s)} mL`]] },
  xbar1: { text: "A média amostral x̄: a estimativa pontual de μ e o centro do intervalo.", facts: () => [['x̄', `${f(O.xbar)} mL`], ["SE = s/√n", `${O.se.toFixed(3)} mL`], ["x̄ − 250", `${f(O.xbar - F.mu0)} mL`]] },
  ci1: { text: `O intervalo de 95%: x̄ ± t*·SE. A barra escura mede 1 SE para cada lado; a barra vermelha mede t* = ${O.ts.toFixed(3)} SE para cada lado.`, facts: () => [['SE', `${O.se.toFixed(3)} mL`], ['t*', O.ts.toFixed(3)], ['margin', `${f(O.me)} mL`], ['interval', `${f(O.lo)} to ${f(O.hi)}`]] },
  mu0: { text: `A média alegada, ${F.mu0} mL. Ela está fora do intervalo de 95%, então não é um valor plausível de μ.`, facts: () => [['μ₀', `${F.mu0} mL`], ["IC de 95%", `${f(O.lo)} to ${f(O.hi)}`], ["IC de 99%", `${f(M.ONE99.lo)} to ${f(M.ONE99.hi)}`]] },
  tcurve1: { text: `A distribuição t com df = ${O.df}: como t = (x̄ − ${F.mu0})/SE variaria de amostra para amostra se μ realmente fosse ${F.mu0}.`, facts: () => [['df', `${O.df}`]] },
  pval1: { text: "Onde o t desta amostra caiu, e o valor-p: a área além dele nas duas caudas, já que Hₐ é bilateral.", facts: () => [['t', f(M.T1)], ['p-value', p3(M.P1)], ['α', '0.05']] },
  pairs: { text: "Cada barra é um aluno: antes (cinza) e depois (preto). Os alunos diferem muito entre si; cada um muda pouco.", facts: () => [['students', `${PD.n}`], ["DP antes", f(W.B.s)], ["DP depois", f(W.A.s)]] },
  diffs: { text: "As mesmas barras, cada uma deslocada para começar em 0: seu comprimento é a diferença daquele aluno, depois − antes. Essas diferenças formam a única amostra analisada.", facts: () => [['x̄_d', f(PD.xbar)], ['s_d', f(PD.s)], ['t', f(M.T_PAIR)], ['p-value', p3(M.P_PAIR)]] },
  pairedCI: { text: "O intervalo de 95% pareado para a diferença média μ_d. O 0 está bem longe dele.", facts: () => [['interval', `${f(PD.lo)} to ${f(PD.hi)}`], ['SE', f(PD.se)]] },
  twoCI: { text: "A análise errada: os mesmos dados tratados como duas amostras independentes. Seu erro padrão inclui toda a variação entre os alunos, então o intervalo é largo e contém o 0.", facts: () => [['interval', `${f(W.lo)} to ${f(W.hi)}`], ['SE', f(W.se)], ['p-value', p3(M.P_WRONG)]] },
  brandA: { text: `Duração de ${A.n} pilhas da marca A e sua média (barra azul).`, facts: () => [['n', `${A.n}`], ['x̄', `${f(A.xbar)} h`], ['s', `${f(A.s)} h`]] },
  brandB: { text: `Duração de ${B.n} pilhas da marca B e sua média (barra azul).`, facts: () => [['n', `${B.n}`], ['x̄', `${f(B.xbar)} h`], ['s', `${f(B.s)} h`]] },
  diffCI: { text: "O intervalo t de 95% para duas amostras para μ_A − μ_B: a diferença das médias amostrais ± t*·SE.", facts: () => [["x̄_A − x̄_B", `${f(TT.d)} h`], ['SE', TT.se.toFixed(3)], ['df', TT.df.toFixed(1)], ['interval', `${f(TT.lo)} to ${f(TT.hi)}`]] },
  claims2: { text: `Duas alegações frente ao intervalo: 0 (nenhuma diferença) está fora dele, então não é plausível; ${M.TWO.claim} horas está dentro, então é plausível, mas não comprovada.`, facts: () => [['0', 'outside'], [`${M.TWO.claim} h`, 'inside']] },
  tcurve2: { text: `A distribuição t com df = ${TT.df.toFixed(1)}, pela fórmula de duas amostras.`, facts: () => [['df', TT.df.toFixed(1)], ["df conservador", `${TT.dfc}`]] },
  pval2: { text: "Onde o t de duas amostras caiu, e o valor-p: a área acima dele, já que Hₐ é μ_A − μ_B > 0.", facts: () => [['t', f(M.T2)], ['p-value', p3(M.P2)], ["com df = " + TT.dfc, p3(M.P2C)]] },
  tree: { text: "As perguntas que escolhem o procedimento: que tipo de dados (e, portanto, qual parâmetro) e depois como os dados foram produzidos.", facts: () => [['quantitative', "média, t"], ['categorical', "proporção, z"]] },
  path: { text: "O caminho que este exemplo segue pelas perguntas, terminando no seu procedimento.", facts: s => { const { k } = M.chooseAt(M.clk(s, 'choose')); return [['example', M.CHOOSE.ex[k][0]], ['procedure', M.NODE[M.CHOOSE.ex[k][1][2]]]]; } },
};
