// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), e1 = x => `${+x.toFixed(1)}`, pct = p => `${+(100 * p).toFixed(1)}%`;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(1).replace(/\.0$/, '');
const G = M.GOF, cats = G.cats, T = M.TAB;
const big = cats[M.BIG], bigT = `${T.rows[M.BIG_T[0]]}, ${T.cols[M.BIG_T[1]]}`;
const flatTC = M.TC.flat(), second = flatTC.indexOf([...flatTC].sort((a, b) => b - a)[1]), sec = [Math.floor(second / M.C), second % M.C];
const [w0, w1] = [0, 0];                                       // the worked cell of 8.4: first row, first column
const simP = M.SIM_BEYOND / M.SIM.n;
const CRITS = [1, 2, 3, 4, 5, 10].map(df => [df, M.chiStar(0.05, df), M.chiStar(0.01, df)]);
// a two-way table: observed with expected in brackets, and the margins
const twoWay = (withE = true) => `<table class="data">
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>total</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>total</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Testes qui-quadrado", sub: "contagens versus valores esperados",
    body: `
      <p class="lede">Um teste qui-quadrado verifica se as contagens em categorias estão longe demais do que uma hipótese prevê para atribuir o desvio ao acaso.</p>
      <p>Um fabricante de doces diz que seus pacotes são ${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')}. Conta-se um pacote de ${G.n} (barras pretas). Se a afirmação for verdadeira, o pacote deve ter cerca de ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])} azuis, e assim por diante (fantasmas azuis).</p>
      <p>Nenhum pacote coincide exatamente. As hastes vermelhas são as diferenças, observado − esperado. Cada diferença é elevada ao quadrado e dividida pela contagem esperada, e as parcelas se somam em um só número, a <b>estatística qui-quadrado</b>, χ² = ${f2(M.CHI)}.</p>
      <p>χ² pequeno significa que as contagens ficam perto da afirmação; χ² grande, que não. Este capítulo pergunta quão grande é grande demais: para uma variável contra uma distribuição alegada (<b>aderência</b>) e para tabelas de dupla entrada (<b>homogeneidade</b> e <b>independência</b>).</p>`,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "Um saco de doces diante da alegação",
  },
  {
    kicker: '8.1', title: "Meus resultados são inesperados?", sub: "o que o acaso sozinho produziria",
    body: `
      <p class="lede">Amostras aleatórias variam. Para avaliar um resultado, compare-o com os resultados que só o acaso produz quando a afirmação é verdadeira.</p>
      <p>A figura enche ${M.SIM.n} pacotes de ${G.n} ao acaso, exatamente com a mistura alegada. Cada pacote simulado (à esquerda) erra um pouco as contagens esperadas, e seu χ² aparece como um ponto no gráfico de pontos.</p>
      <p>Mesmo com a afirmação verdadeira, χ² nunca é 0 e costuma ficar em poucas unidades. Estes ${M.SIM.n} valores têm média ${f2(M.SIM_MEAN)}. Apenas ${M.SIM_BEYOND} dos ${M.SIM.n} (em vermelho) alcançam o ${f2(M.CHI)} do pacote real: uma proporção de ${f3(simP)}.</p>
      <p>Essa é a lógica de todo teste: <b>se a afirmação fosse verdadeira, com que frequência veríamos um resultado pelo menos tão extremo?</b> Se raramente, o resultado é evidência <b>estatisticamente significativa</b> contra a afirmação. Se frequentemente, os dados não dão motivo para duvidar dela, o que não prova que seja verdadeira.</p>
      <p>A curva cinza é a distribuição χ² para a qual os pontos tendem. Ela nos permite achar a probabilidade sem simular (8.3).</p>`,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "χ² de sacos sorteados sob a alegação",
  },
  {
    kicker: '8.2', title: "Montando um teste de aderência", sub: "hipóteses, contagens esperadas, condições",
    body: `
      <p class="lede">Um <b>teste qui-quadrado de aderência</b> verifica se a distribuição de uma variável categórica coincide com uma distribuição alegada.</p>
      <p>As <b>hipóteses</b> são sobre as proporções populacionais, nunca sobre as contagens da amostra:</p>
      <p>H<sub>0</sub>: <i>p</i><sub>azul</sub> = ${G.claim[0]}, <i>p</i><sub>laranja</sub> = ${G.claim[1]}, … , <i>p</i><sub>marrom</sub> = ${G.claim[5]} (a distribuição alegada está correta).<br>H<sub>a</sub>: pelo menos uma das proporções difere da afirmação.</p>
      <p>H<sub>a</sub> não diz que “todas diferem” e não indica direção.</p>
      <p>As <b>contagens esperadas</b> são <i>n</i> × <i>p</i><sub><i>i</i></sub>, calculadas a partir de H<sub>0</sub>:</p>
      <table class="data"><tr><th>cor</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th><i>p</i> alegado</th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>esperado</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>Elas somam <i>n</i> = ${G.n} e não precisam ser números inteiros: não as arredonde.</p>
      <p><b>Condições.</b> <b>Aleatoriedade:</b> amostra aleatória (ou experimento aleatorizado). <b>10%:</b> na amostragem sem reposição, <i>n</i> ≤ 10% da população (${G.n} doces é bem menos que 10% de todos os doces do fabricante). <b>Contagens grandes:</b> toda contagem <i>esperada</i> é de pelo menos 5; aqui a menor é ${e1(Math.min(...M.EXP))}. Verifique as contagens esperadas, não as observadas.</p>`,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "O que a alegação prevê",
  },
  {
    kicker: '8.3', title: "A estatística qui-quadrado", sub: "diferenças ao quadrado, ponderadas pelo esperado",
    body: `
      <p class="lede">A estatística χ² soma, sobre todas as categorias, a diferença ao quadrado entre observado e esperado, dividida pela contagem esperada.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>cor</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>total</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>As diferenças sempre somam 0, então não podem ser somadas como estão: elevar ao quadrado faz cada uma contar. Dividir por E faz uma diferença pesar mais quando se esperava pouco: errar por 10 em 20 esperados importa mais que errar por 10 em 200.</p>
      <p>Os <b>graus de liberdade</b> são o número de categorias menos um: df = ${M.K} − 1 = ${M.DF}. Conhecidas cinco contagens, a sexta fica determinada pelo total.</p>
      <p>A <b>maior contribuição</b> mostra onde os dados e a afirmação mais discordam: ${big}, ${f2(M.CON[M.BIG])} dos ${f2(M.CHI)}, com ${M.OBS[M.BIG]} observados contra ${e1(M.EXP[M.BIG])} esperados: menos doces ${big} que o alegado.</p>`,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "As parcelas do χ²",
  },
  {
    kicker: '8.3', title: "O valor-p e a conclusão", sub: "quão longe na cauda",
    body: `
      <p class="lede">O valor-p é a área sob a curva χ² com o df do teste, a partir do χ² observado e além dele: valores grandes são evidência contra H<sub>0</sub>, então o teste sempre olha a cauda direita.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>A simulação em 8.1 deu ${f3(simP)}, resposta próxima.</p>
      <p><b>Interpretação.</b> Supondo que a distribuição alegada pelo fabricante esteja correta, há probabilidade ${f3(M.P)} de obter um χ² de ${f2(M.CHI)} ou maior só por acaso em uma amostra aleatória de ${G.n} doces.</p>
      <p><b>Conclusão.</b> Como <i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha}, rejeita-se H<sub>0</sub>. Há evidência convincente de que a distribuição de cores dos doces deste fabricante difere da afirmação.</p>
      <p>Com uma tabela em vez de tecnologia: o valor crítico para df = ${M.DF} e cauda de ${G.alpha} é χ²* = ${f2(M.CRIT)} (azul). ${f2(M.CHI)} &gt; ${f2(M.CRIT)}, então <i>p</i> &lt; ${G.alpha}.</p>
      <p>Se <i>p</i> fosse maior que α, a conclusão seria “sem evidência convincente de que a distribuição difere”: nunca “a afirmação está correta” e nunca “aceitar H<sub>0</sub>”. Um teste χ² também não diz em que sentido a distribuição se desvia; para isso, olhe as maiores contribuições.</p>`,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "A cauda além de χ²",
  },
  {
    kicker: '8.3', title: "As distribuições qui-quadrado", sub: "uma família, uma para cada gl",
    body: `
      <p class="lede">As distribuições χ² são uma família de curvas de densidade, uma para cada número de graus de liberdade.</p>
      <p>Cada uma assume apenas valores de 0 ou mais, pois χ² é uma soma de quadrados. Cada uma é <b>assimétrica à direita</b>. Sua <b>média é df</b> e, para df ≥ 2, seu pico está em df − 2.</p>
      <p>Conforme df cresce, a curva se desloca para a direita, se espalha e fica menos assimétrica (a curva vermelha passa de df = ${M.FAM.lo} a ${M.FAM.hi}). Mais categorias significam mais parcelas na soma, então espera-se um χ² maior mesmo quando H<sub>0</sub> é verdadeira.</p>
      <p>Assim, o mesmo χ² pode ser forte evidência com um df e nenhuma com outro. Os valores críticos superiores:</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>cauda 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>cauda 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>Uma checagem rápida: um χ² próximo de seu df é comum. O ${f2(M.CHI)} dos doces é mais que o dobro de seu df de ${M.DF}.</p>
      <p>A distribuição χ² é apenas uma aproximação da verdadeira distribuição amostral da estatística. Ela é boa quando toda contagem esperada é de pelo menos 5: por isso a condição importa.</p>`,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "Assimétrica à direita, centrada em gl",
  },
  {
    kicker: '8.4', title: "Contagens esperadas em tabelas de dupla entrada", sub: "a partir das margens",
    body: `
      <p class="lede">Em uma tabela de dupla entrada, cada contagem esperada é o total da linha vezes o total da coluna, dividido pelo total da tabela.</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>Uma amostra aleatória de ${M.NT} adultos, cada um classificado por faixa etária e principal fonte de notícias. Contagens observadas, com as esperadas entre parênteses:</p>
      ${twoWay()}
      <p><b>Por que funciona.</b> No total, ${M.COLT[w1]} de ${M.NT} adultos (${pct(M.COLT[w1] / M.NT)}) se informam ${T.cols[w1]}. Se a faixa etária não fizesse diferença, a mesma proporção dos ${M.ROWT[w0]} adultos de ${T.rows[w0]} faria o mesmo: ${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}.</p>
      <p>As contagens esperadas têm as mesmas marginais que as observadas. A figura calcula uma célula por vez: a tampa vermelha é a contagem esperada, e os blocos azuis são os dois totais de onde ela vem.</p>
      <p>Mantenha as casas decimais. As contagens esperadas são médias de muitas amostras, não contagens que possam ser observadas.</p>`,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "Cada célula a partir de sua linha e coluna",
  },
  {
    kicker: '8.5', title: "Homogeneidade ou independência?", sub: "o planejamento decide",
    body: `      <p class="lede">A mesma tabela de dupla entrada pode vir de dois planejamentos, e o planejamento decide qual é o teste.</p>
      <p><b>Homogeneidade</b> (esquerda): amostras aleatórias <i>separadas</i> de várias populações (ou de grupos em um experimento), com uma variável categórica registrada. Aqui, uma amostra de cada faixa etária, e cada pessoa responde qual é sua fonte de notícias. Os totais das linhas foram definidos pelo planejamento.</p>
      <p>H<sub>0</sub>: a distribuição da fonte de notícias é a mesma nas três faixas etárias. H<sub>a</sub>: a distribuição da fonte de notícias não é a mesma nas três.</p>
      <p><b>Independência</b> (direita): <i>uma</i> amostra aleatória de uma população, com duas variáveis categóricas registradas para cada indivíduo. Apenas o total da tabela foi fixado; quantos caem em cada faixa etária fica por conta do acaso.</p>
      <p>H<sub>0</sub>: não há associação entre faixa etária e fonte de notícias entre os adultos (elas são independentes). H<sub>a</sub>: há uma associação (elas não são independentes).</p>
      <table class="data"><tr><th></th><th>homogeneidade</th><th>independência</th></tr>
        <tr><td>amostras</td><td>uma por população ou grupo</td><td>uma</td></tr><tr><td>variáveis</td><td>uma</td><td>duas</td></tr>
        <tr><td>pergunta</td><td>mesma distribuição em cada uma?</td><td>há associação?</td></tr></table>
      <p>A aritmética é a mesma: contagens esperadas, χ², df e valor-p. <b>Condições</b>, para ambos: amostras aleatórias (ou atribuição aleatória); cada amostra com no máximo 10% de sua população; todas as contagens esperadas de pelo menos 5.</p>`,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "Três amostras ou uma",
  },
  {
    kicker: '8.6', title: "Realizando um teste para uma tabela de dupla entrada", sub: "χ² e gl = (r − 1)(c − 1)",
    body: `      <p class="lede">Para uma tabela de dupla entrada, χ² soma (O − E)²/E em todas as células, e df = (linhas − 1)(colunas − 1).</p>
      <p>A amostra de fontes de notícias é uma amostra com duas variáveis: um teste de independência, com α = ${T.alpha}.</p>
      <p>H<sub>0</sub>: faixa etária e principal fonte de notícias são independentes entre os adultos. H<sub>a</sub>: elas estão associadas.</p>
      <p><b>Condições.</b> Uma amostra aleatória; ${M.NT} é menos de 10% de todos os adultos; a menor contagem esperada é ${M.MIN_TE.toFixed(1)}, pelo menos 5.</p>
      <p>A contribuição de cada célula (colunas vermelhas):</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>Por que (<i>r</i> − 1)(<i>c</i> − 1): com as margens fixas, depois de preencher um canto 2 × 2 da tabela, todas as outras células decorrem dos totais.</p>
      <p>As maiores contribuições: ${bigT} (${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}: ${M.TO[M.BIG_T[0]][M.BIG_T[1]]} observado, ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)} esperado) e ${T.rows[sec[0]]}, ${T.cols[sec[1]]} (${f2(M.TC[sec[0]][sec[1]])}: ${M.TO[sec[0]][sec[1]]} observado, ${M.TE[sec[0]][sec[1]].toFixed(1)} esperado). Os adultos mais jovens tendem ao online e se afastam do impresso.</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "Nove contribuições",
  },
  {
    kicker: '8.6', title: "A conclusão, no contexto", sub: "evidência de associação, não de causa",
    body: `      <p class="lede">O valor-p é a área além de χ² sob a curva com df = (<i>r</i> − 1)(<i>c</i> − 1), e a conclusão é sobre as populações, em contexto.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>Conclusão.</b> Como <i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha}, rejeitamos H<sub>0</sub>. Há evidência convincente de uma associação entre faixa etária e principal fonte de notícias entre os adultos.</p>
      <p>Pelo valor crítico: χ²* = ${f2(M.CRIT_T)} para df = ${M.DF_T}, e ${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)}.</p>
      <p><b>Não é causa.</b> Este é um estudo observacional: o teste encontra uma associação e não diz nada sobre a idade causar a escolha da fonte de notícias. Só um experimento aleatorizado, testado quanto à homogeneidade entre seus grupos de tratamento, pode mostrar causa.</p>
      <p>Se as mesmas contagens viessem de três amostras separadas, a conclusão seria: evidência convincente de que a distribuição da fonte de notícias difere entre as três faixas etárias.</p>
      <p><b>Erros comuns.</b> Escrever hipóteses sobre a amostra; usar porcentagens no lugar de contagens; verificar as contagens observadas em vez das esperadas; df = <i>rc</i> − 1; concluir que H<sub>0</sub> é verdadeira quando <i>p</i> é grande.</p>`,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "gl = 4 e a cauda",
  },
  {
    kicker: '8.7', title: "Escolhendo um procedimento", sub: "z para proporções ou χ²",
    body: `      <p class="lede">Para dados categóricos, a escolha depende de quantas amostras há, quantas variáveis e quantas categorias.</p>
      <table class="data"><tr><th>os dados</th><th>procedimento</th></tr>
        <tr><td>uma amostra, uma variável de duas categorias, uma afirmação sobre <i>p</i></td><td>teste <i>z</i> de uma amostra (ou intervalo) para <i>p</i></td></tr>
        <tr><td>duas amostras ou grupos, uma variável de duas categorias</td><td><i>z</i> de duas amostras para <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>uma amostra, uma variável com várias categorias, contra uma afirmação</td><td>χ² de aderência, df = <i>k</i> − 1</td></tr>
        <tr><td>várias amostras ou grupos, uma variável</td><td>χ² de homogeneidade, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>uma amostra, duas variáveis</td><td>χ² de independência, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>Os procedimentos z estimam: dão um intervalo de confiança e permitem uma H<sub>a</sub> unilateral (“maior que”). Os testes χ² apenas testam, e sua H<sub>a</sub> não tem direção.</p>
      <p>Com dois grupos e duas categorias, o teste <i>z</i> de duas amostras com H<sub>a</sub> bilateral e o teste χ² de homogeneidade dão o mesmo valor-p (χ² = <i>z</i><sup>2</sup>).</p>
      <p>Leia o planejamento primeiro: como a amostra foi colhida e o que foi registrado sobre cada indivíduo? A figura mostra a forma que cada planejamento deixa nos dados e escolhe um procedimento para cada pergunta.</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "Qual teste?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `O pacote, contado bala por bala. Estas são as contagens observadas: elas devem somar ${G.n}.`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "O que a afirmação prevê: n vezes cada proporção afirmada. Calculado só a partir de H₀, antes de abrir o pacote.", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "Observado menos esperado para cada cor. Algumas são positivas e outras negativas, e juntas somam 0: por isso cada uma é elevada ao quadrado antes de somar.", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `As contribuições (O − E)²/E, um bloco por cor, empilhados: a altura da pilha é χ². A linha tracejada é o valor crítico para df = ${M.DF} com α = ${G.alpha}.`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `Um pacote de ${G.n} sorteado ao acaso exatamente da mistura afirmada (preto), contra as contagens esperadas (azul). Mesmo com H₀ verdadeira, as contagens não coincidem.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "nenhum ainda"]]; } },
  simDots: { text: `Cada ponto é o χ² de um pacote simulado. Os pontos vermelhos são pelo menos tão grandes quanto o ${f2(M.CHI)} do pacote real: sua proporção estima o valor-p.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ observado", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `A densidade χ² com df = ${M.DF}, escalada para ${M.SIM.n} pacotes. Os pontos preenchem o espaço sob ela.`, facts: () => [["média da curva", `${M.DF}`], ["média dos pontos", f2(M.SIM_MEAN)]] },
  simObs: { text: "O χ² do pacote real. A questão é com que frequência só o acaso chega tão longe para a direita.", facts: () => [['χ²', f2(M.CHI)], ["p simulado", f3(simP)]] },
  pdf: { text: `A distribuição χ² com df = ${M.DF}: como a estatística variaria de pacote para pacote se a afirmação fosse verdadeira.`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "O valor-p: a área no χ² observado e além dele. Só a cauda direita conta: χ² grande é evidência contra H₀, χ² pequeno não é.", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "O χ² observado, do saco.", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `O valor crítico: 5% da área está além dele. Um χ² além dele tem p < ${G.alpha}.`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "Quatro membros da família χ². Cada um é assimétrico à direita e nunca negativo; df maior desloca a curva para a direita e a torna mais simétrica.", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "Uma curva χ² e sua média, que é igual ao seu df. A curva começa em 0 e é puxada para a direita pela cauda.",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²* (0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `As contagens observadas, um bloco por célula. Uma amostra aleatória de ${M.NT} adultos.`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "As contagens esperadas se as duas variáveis fossem independentes (fantasmas azuis): total da linha × total da coluna / total da tabela. A tampa vermelha é a célula que está sendo calculada.",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["total da linha", `${M.ROWT[i]}`], ["total da coluna", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "Os totais de cada linha e coluna. As contagens esperadas são construídas só a partir deles.", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "O (O − E)²/E de cada célula. As mais altas mostram onde a tabela mais se afasta da independência.", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "As nove contribuições empilhadas: χ² da tabela.", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `A distribuição χ² com df = ${M.DF_T}.`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "O valor-p da tabela: a área além do seu χ².", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "O χ² da tabela.", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `O valor crítico para df = ${M.DF_T} com α = ${T.alpha}.`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "Três populações, uma amostra aleatória separada de cada uma, uma variável registrada. Quantos caem em cada linha é fixado de antemão. Teste: as distribuições são iguais?", facts: () => [['samples', '3'], ['variables', "1 (fonte de notícias)"], ['test', "χ² de homogeneidade"]] },
  indep: { text: "Uma população, uma amostra aleatória, duas variáveis registradas para cada pessoa. Só o total é fixado. Teste: as variáveis estão associadas?", facts: () => [['samples', '1'], ['variables', "2 (idade, fonte de notícias)"], ['test', "χ² de independência"]] },
  c1p: { text: "Uma amostra, uma variável com dois resultados, comparada com um p afirmado.", facts: () => [['procedure', "z para uma amostra para p"]] },
  c2p: { text: "Duas amostras independentes (ou dois grupos de tratamento), uma variável com dois resultados.", facts: () => [['procedure', "z para duas amostras para p₁ − p₂"]] },
  cGof: { text: "Uma amostra, uma variável com várias categorias, contra uma distribuição afirmada.", facts: () => [['procedure', "χ² de aderência"], ['df', "k − 1"]] },
  cHom: { text: "Várias amostras ou grupos, uma variável categórica: as distribuições coincidem?", facts: () => [['procedure', "χ² de homogeneidade"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "Uma amostra, duas variáveis categóricas: elas estão associadas?", facts: () => [['procedure', "χ² de independência"], ['df', "(r − 1)(c − 1)"]] },
};
