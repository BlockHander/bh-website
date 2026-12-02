// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>fêmur (cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>altura (cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>total</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>total</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>todos</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Explorando dados de duas variáveis", sub: "diagramas de dispersão e a reta de mínimos quadrados",
    body: `
      <p class="lede">Duas coisas medidas em cada indivíduo: uma informa sobre a outra e em que medida?</p>
      <p>Cientistas forenses estimam a altura de uma pessoa a partir de um único osso. A figura mostra o comprimento do fêmur (osso da coxa) em função da altura de ${F.n} adultos. Pessoas mais altas têm fêmures mais longos, e os pontos ficam perto de uma reta.</p>
      <p>Qual reta? Uma reta traçada entre os pontos erra cada um deles por um <b>resíduo</b>, em vermelho. Eleve cada resíduo ao quadrado (os quadrados vermelhos) e some suas áreas. À medida que a reta de teste gira, a área total muda; a <b>reta de mínimos quadrados</b> é a que a torna mínima: aqui <i>ŷ</i> = ${A1} + ${B2}<i>x</i>, com área total de ${M.SSE.toFixed(0)} cm².</p>
      <p>O capítulo começa com variáveis categóricas (tabelas de dupla entrada, gráficos de barras, porcentagens condicionais), depois descreve diagramas de dispersão, mede a associação linear com a <b>correlação</b> <i>r</i>, ajusta e verifica a reta de mínimos quadrados e pergunta o que um único ponto incomum, ou uma curva, faz com ela.</p>`,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "A reta de mínimos quadrados",
  },
  {
    kicker: '2.1', title: "As variáveis estão relacionadas?", sub: "um padrão ou acaso?",
    body: `
      <p class="lede">Duas variáveis são <b>associadas</b> quando conhecer o valor de uma diz algo sobre o valor da outra.</p>
      <p>A estatística começa com uma pergunta sobre variação. Adultos com fêmures mais longos tendem a ser mais altos? A forma como um aluno vai à escola depende de onde ele mora? Cada pergunta relaciona duas variáveis medidas nos mesmos indivíduos.</p>
      <p>Os dados sempre variam, então algum padrão pode surgir só por acaso. A figura testa isso. À esquerda estão os pares reais, <i>r</i> = ${R2}. À direita, as mesmas ${F.n} alturas são embaralhadas, ao acaso, entre os mesmos ${F.n} fêmures, várias vezes. O embaralhamento quebra qualquer ligação real, então o padrão que sobra é acaso.</p>
      <p>Abaixo, a correlação de cada um dos ${M.SHUF.k} embaralhamentos. Elas se espalham em torno de 0, e a mais distante é ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])}. O valor real, ${R2}, está além de todas: o acaso sozinho não é uma explicação plausível para um padrão tão forte.</p>
      <p>Esse é o raciocínio do curso inteiro em miniatura: pergunte o que o acaso sozinho produziria e veja se os dados se parecem com isso. As unidades seguintes tornam isso exato.</p>`,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "Os pares reais e os embaralhados",
  },
  {
    kicker: '2.2', title: "Duas variáveis categóricas", sub: "tabelas de contingência e gráficos de barras",
    body: `
      <p class="lede">Uma <b>tabela de dupla entrada</b> conta os indivíduos em cada combinação de duas variáveis categóricas.</p>
      <p>Perguntou-se a ${M.TOT} alunos onde moram e como costumam ir à escola:</p>
      ${twoWay}
      <p>Os totais nas bordas são as contagens <b>marginais</b>: cada variável sozinha. ${M.COLT[2]} dos ${M.TOT} alunos vão de carro, seja qual for o lugar.</p>
      <p>As <b>barras lado a lado</b> (esquerda) desenham as contagens. São fáceis de ler, mas difíceis de comparar quando os grupos têm tamanhos diferentes: há ${M.ROWT[1]} alunos do subúrbio, mas só ${M.ROWT[2]} da zona rural, então as contagens enganam.</p>
      <p>As <b>barras segmentadas</b> (direita) resolvem isso: cada grupo é uma barra de altura 100%, dividida nas proporções dos seus próprios alunos. Os alunos da zona rural vão de carro ${pc(M.COND[2][2])} das vezes, os da cidade ${pc(M.COND[0][2])}. Um <b>gráfico de mosaico</b> (2.3) também faz a largura de cada barra corresponder ao tamanho do seu grupo.</p>
      <p>Escolha a variável que divide as barras de acordo com a pergunta. Para comparar como cada lugar se desloca, faça uma barra por lugar.</p>`,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "Contagens e proporções",
  },
  {
    kicker: '2.3', title: "Conjunta, marginal e condicional", sub: "três tipos de frequência relativa",
    body: `
      <p class="lede">Uma frequência relativa divide uma contagem por um total. O total pelo qual você divide define o que ela significa.</p>
      <ul>
        <li><b>Conjunta</b>: uma célula sobre o total da tabela. ${C.n[2][2]} de ${M.TOT} estudantes são da zona rural e vão de carro: ${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}.</li>
        <li><b>Marginal</b>: o total de uma linha ou coluna sobre o total da tabela. ${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])} de todos os estudantes vão de carro.</li>
        <li><b>Condicional</b>: uma célula sobre o total da sua própria linha ou coluna. Dos estudantes da zona rural, ${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])} vão de carro. Dos que vão de carro, ${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)} são da zona rural.</li>
      </ul>
      <p>As duas últimas diferem: “entre os estudantes da zona rural, a proporção que vai de carro” e “entre os que vão de carro, a proporção da zona rural” dividem por totais diferentes. Leia o enunciado e veja qual é o grupo citado depois de <i>entre</i> ou <i>dado que</i>: esse total é o denominador.</p>
      <p>O <b>gráfico de mosaico</b> mostra as três ao mesmo tempo. A largura de cada coluna é a proporção marginal do local; a altura de cada bloco é a proporção condicional dentro do local; assim, a área de cada bloco é a proporção conjunta. O bloco rural de carro corresponde a ${pc(M.JOINT[2][2], 1)} do mosaico inteiro.</p>
    `,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "A área é uma proporção conjunta",
  },
  {
    kicker: '2.3', title: "Associação entre variáveis categóricas", sub: "compare as distribuições condicionais",
    body: `
      <p class="lede">Duas variáveis categóricas estão associadas quando a distribuição condicional de uma difere entre as categorias da outra.</p>
      <p>As distribuições condicionais do meio de transporte, para cada local e para todos os estudantes juntos:</p>
      ${condTable}
      <p>Se o meio de transporte não dependesse do local, todas as linhas seriam iguais à linha “todos”, e as barras segmentadas seriam cortadas nas mesmas alturas. Não são: a proporção de carro sobe de ${pc(M.COND[0][2])} na cidade para ${pc(M.COND[1][2])} nos subúrbios e ${pc(M.COND[2][2])} na zona rural, enquanto a de a pé ou de bicicleta cai de ${pc(M.COND[0][0])} para ${pc(M.COND[2][0])}. Há uma associação entre onde o estudante mora e como ele vai para a escola.</p>
      <p>Compare <b>porcentagens</b>, não contagens. ${C.n[1][2]} estudantes suburbanos de carro superam em número os ${C.n[2][2]} rurais, mas uma proporção menor dos estudantes suburbanos vai de carro.</p>
      <p>Uma associação nos dados não prova causa. Morar na zona rural não necessariamente causa o uso do carro: a distância até a escola, uma variável que não está na tabela, pode explicar boa parte disso. O Capítulo 8 testa se uma diferença assim poderia ser acaso (o teste χ²).</p>
    `,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "As barras são divididas de modo igual?",
  },
  {
    kicker: '2.4', title: "Diagramas de dispersão", sub: "direção, forma, força e características incomuns",
    body: `
      <p class="lede">Um <b>diagrama de dispersão</b> mostra duas variáveis quantitativas medidas nos mesmos indivíduos, com um ponto por indivíduo.</p>
      <p>A variável <b>explicativa</b> vai no eixo <i>x</i>: a que pode explicar ou prever. A variável <b>resposta</b> vai no eixo <i>y</i>: o resultado. Aqui, o comprimento do fêmur explica a altura.</p>
      ${femurTable}
      <p>Descreva um diagrama de dispersão por quatro características, no contexto:</p>
      <ul>
        <li><b>Direção</b>: positiva (<i>x</i> maior vai com <i>y</i> maior), negativa ou nenhuma.</li>
        <li><b>Forma</b>: linear, curva ou em grupos.</li>
        <li><b>Força</b>: quão de perto os pontos seguem a forma: forte, moderada ou fraca.</li>
        <li><b>Características incomuns</b>: valores atípicos, lacunas, grupos.</li>
      </ul>
      <p>Aqui: há uma associação linear, positiva e forte entre o comprimento do fêmur e a altura destes adultos, sem valores atípicos evidentes. Os gráficos pequenos mostram outros padrões: um negativo mais fraco, uma curva forte e nenhuma associação.</p>
    `,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "Quatro características a descrever",
  },
  {
    kicker: '2.5', title: "Correlação", sub: "a força de uma associação linear, como um número",
    body: `
      <p class="lede">A <b>correlação</b> <i>r</i> mede a direção e a força de uma associação linear entre duas variáveis quantitativas.</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>Padronize cada variável: <i>z<sub>x</sub></i> e <i>z<sub>y</sub></i> dizem a quantos desvios padrão um valor está da sua média. Retas nas médias dividem o gráfico em quatro quadrantes. Um ponto acima e à direita (ou abaixo e à esquerda) tem produto <i>z<sub>x</sub>z<sub>y</sub></i> positivo, um retângulo vermelho; acima e à esquerda ou abaixo e à direita, produto negativo, azul.</p>
      <p>Some as áreas com sinal e divida por <i>n</i> − 1. Para os fêmures, ${F.n} produtos somam ${M.PROD_SUM.toFixed(3)}, e ${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3}. Quase toda a área é vermelha: uma associação positiva forte.</p>
      <p><i>r</i> fica entre −1 e 1. O sinal é a direção; o tamanho é a força: perto de ±1 os pontos ficam próximos de uma reta, perto de 0 não há padrão <i>linear</i>. Interprete no contexto: <i>r</i> = ${R2} indica uma associação linear, positiva e forte entre o comprimento do fêmur e a altura.</p>
      <p>Na prova, calcule <i>r</i> com a calculadora; saiba o que ele significa.</p>
    `,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "Somando os produtos",
  },
  {
    kicker: '2.5', title: "O que r não diz", sub: "apenas linear, sensível a valores atípicos, não é causalidade",
    body: `
      <p class="lede"><i>r</i> resume um padrão em linha reta. Olhe sempre primeiro o diagrama de dispersão.</p>
      <ul>
        <li><b>Somente linear.</b> O gráfico vermelho tem uma relação curva forte, mas <i>r</i> = ${f(K.curved.r)}. <i>r</i> perto de 0 significa nenhuma associação <i>linear</i>, não nenhuma associação. Um <i>r</i> alto também não prova que uma reta seja a forma certa.</li>
        <li><b>Sem unidades.</b> <i>r</i> não muda se uma das variáveis mudar de unidade: com os fêmures em polegadas, <i>r</i> continua ${M.R_IN.toFixed(3)}. Trocar <i>x</i> e <i>y</i> também não o altera.</li>
        <li><b>Não é resistente.</b> Como a média, <i>r</i> pode mudar muito por causa de um único ponto atípico (2.9).</li>
        <li><b>Não é causalidade.</b> Uma correlação forte não significa que mudar <i>x</i> muda <i>y</i>. Uma <b>variável oculta</b> pode influenciar ambas (as vendas de sorvete e os afogamentos aumentam com o calor do verão), ou a relação pode ir no sentido contrário. Só um experimento bem planejado (Capítulo 3) mostra causa.</li>
      </ul>
      <p>Os quatro gráficos pequenos: ${K.pos.name}, <i>r</i> = ${f(K.pos.r)}; ${K.neg.name}, <i>r</i> = ${f(K.neg.r)}; ${K.curved.name}, <i>r</i> = ${f(K.curved.r)}; ${K.none.name}, <i>r</i> = ${f(K.none.r)}.</p>
    `,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "Associação forte, mas r perto de 0",
  },
  {
    kicker: '2.6', title: "Modelos de regressão linear", sub: "uma reta para prever y a partir de x",
    body: `
      <p class="lede">Uma <b>reta de regressão</b> modela como uma resposta <i>y</i> muda com uma variável explicativa <i>x</i> e prevê <i>y</i> para um dado <i>x</i>.</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i> (y chapéu) é um valor <b>previsto</b>, não observado: escreva o chapéu. <i>b</i> é a inclinação e <i>a</i> o intercepto com o eixo <i>y</i>. Escreva o modelo no contexto: altura prevista = ${A1} + ${B2} (comprimento do fêmur).</p>
      <p><b>Prevendo.</b> Para um fêmur de ${M.PRED.x.toFixed(1)} cm, <i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm. Essa é a altura média que o modelo dá para adultos com esse comprimento de fêmur; qualquer um deles pode ser mais alto ou mais baixo.</p>
      <p><b>Extrapolação</b> é prever fora do intervalo de <i>x</i> nos dados, aqui de ${M.XR[0].toFixed(1)} a ${M.XR[1].toFixed(1)} cm. A reta não tem evidência ali: a forma pode mudar. O fêmur de ${M.PRED.far.toFixed(0)} cm de uma criança dá <i>ŷ</i> = ${FAR.toFixed(1)} cm, a partir de um modelo construído só com adultos. Na figura, o ponto fica cinza sempre que sai do intervalo dos dados.</p>
    `,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "Sobe até a reta, segue até ŷ",
  },
  {
    kicker: '2.7', title: "Resíduos", sub: "o que a reta não captura e o gráfico de resíduos",
    body: `
      <p class="lede">Um <b>resíduo</b> é um valor observado menos o seu valor previsto: a que distância o ponto está acima ou abaixo da reta.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>O adulto com fêmur de ${RX.toFixed(1)} cm tem ${RY.toFixed(1)} cm de altura. A reta prevê ${RYH.toFixed(1)} cm, então o resíduo é ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm: ${f(RY - RYH, 1)} cm mais alto do que o previsto. Um resíduo negativo significa que a reta superestimou. Na reta de mínimos quadrados, os resíduos somam 0.</p>
      <p>Um <b>gráfico de resíduos</b> mostra cada resíduo em função de <i>x</i> (ou de <i>ŷ</i>). Na figura, cada resíduo desce do diagrama de dispersão até o gráfico abaixo: a reta fica deitada em 0.</p>
      <ul>
        <li><b>Sem padrão</b>, uma dispersão uniforme em torno de 0: um modelo linear é adequado. É o que os fêmures mostram.</li>
        <li><b>Uma curva</b> nos resíduos: a relação não é linear; outra forma se ajustaria melhor (2.9).</li>
        <li><b>Um leque</b>, com dispersão crescendo com <i>x</i>: as previsões são menos precisas para <i>x</i> maiores.</li>
      </ul>
      <p>Um gráfico de resíduos mostra o padrão restante com mais clareza que o diagrama de dispersão, porque a tendência da reta foi retirada.</p>
    `,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "A reta deitada",
  },
  {
    kicker: '2.8', title: "Regressão por mínimos quadrados", sub: "a reta que torna menor a soma dos quadrados dos resíduos",
    body: `
      <p class="lede">A <b>reta de regressão de mínimos quadrados</b> é a reta que torna a soma dos quadrados dos resíduos a menor possível.</p>
      <p>À direita, a soma dos quadrados dos resíduos para cada inclinação (cada reta passa pelo ponto das médias): uma parábola, com mínimo em <i>b</i> = ${B2}. Qualquer outra inclinação dá um total maior.</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>Assim, a reta sempre passa por (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)}), e sua inclinação tem o sinal de <i>r</i>. Um aumento de um desvio padrão em <i>x</i> prevê um aumento de <i>r</i> desvios padrão em <i>y</i>: menos que um, a “regressão à média”.</p>
      <p><b>Interpretando.</b> Inclinação: para cada 1 cm a mais de comprimento do fêmur, a altura prevista aumenta cerca de ${B2} cm. Intercepto: um adulto com fêmur de 0 cm teria altura prevista de ${A1} cm; isso é extrapolação e não tem significado aqui, como acontece muitas vezes com o intercepto.</p>
      <p>Fazer a regressão de <i>x</i> sobre <i>y</i> dá uma reta diferente. Preveja a resposta a partir da variável explicativa, não o contrário.</p>
    `,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "Menor na inclinação de mínimos quadrados",
  },
  {
    kicker: '2.8', title: "r² e s", sub: "quão bem a reta se ajusta e quanto ela erra em geral",
    body: `
      <p class="lede">Dois números indicam quão boas são as previsões da reta: o <b>coeficiente de determinação</b> <i>r</i><sup>2</sup> e o <b>desvio padrão dos resíduos</b> <i>s</i>.</p>
      <p>O software exibe a reta assim:</p>
      <table class="data"><tr><th>Preditor</th><th>Coef</th><th>SE Coef</th></tr><tr><td>Constante</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>Fêmur</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p>Leia <i>a</i> ao lado de Constante e <i>b</i> ao lado da variável explicativa: <i>ŷ</i> = ${A1} + ${B2}<i>x</i>. (SE Coef fica para o Capítulo 9.)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}: sem a reta, a soma dos quadrados dos desvios das alturas em relação a <i>ȳ</i> é ${M.SST.toFixed(0)} cm²; em torno da reta, ${M.SSE.toFixed(0)}. A reta elimina 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)} dela. No contexto: cerca de ${pc(L.r2, 1)} da variação na altura é explicada pelo modelo linear com o comprimento do fêmur.</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm, calculado a partir dos resíduos (divida por <i>n</i> − 2):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>No contexto: as alturas reais costumam diferir das alturas previstas pela reta em cerca de ${L.s.toFixed(1)} cm. A faixa azul é <i>ŷ</i> ± <i>s</i>.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "Em geral a até s da reta",
  },
  {
    kicker: '2.9', title: "Valores atípicos, alavancagem e influência", sub: "o que um único ponto pode fazer com a reta",
    body: `
      <p class="lede">Um único ponto incomum pode mudar muito uma regressão, ou quase nada. O lugar onde ele fica decide.</p>
      <ul>
        <li>Um <b>outlier</b> (valor atípico) na regressão é um ponto com resíduo grande: bem acima ou abaixo da reta.</li>
        <li>Um ponto de <b>alta alavancagem</b> tem um valor de <i>x</i> distante de <i>x̄</i>. Ele pode inclinar a reta.</li>
        <li>Um ponto <b>influente</b> é aquele cuja remoção muda bastante a inclinação, o intercepto ou a correlação. Pontos de alta alavancagem muitas vezes são influentes.</li>
      </ul>
      <p>O ponto vermelho é adicionado aos ${F.n} adultos e movido. A reta cinza é a reta sem ele:</p>
      <table class="data"><tr><th>o 15º ponto</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>nenhum</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>Bem à direita e sobre a reta: alta alavancagem, mas não influente na inclinação; ele até aumenta <i>r</i>. Bem à direita e abaixo da reta: arrasta a inclinação de ${L.b.toFixed(2)} para ${XF[1].b.toFixed(2)}, sendo influente. Perto de <i>x̄</i> e bem acima: um outlier que reduz <i>r</i> para ${XF[2].r.toFixed(3)}, mas quase não move a inclinação.</p>
      <p>Nunca apague um ponto incomum sem pensar. Verifique se há erro; se for real, apresente o ajuste com e sem ele.</p>`,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "Um ponto, movido",
  },
  {
    kicker: '2.9', title: "Transformando em uma reta", sub: "os logaritmos retificam o crescimento exponencial",
    body: `
      <p class="lede">Quando um diagrama de dispersão é curvo, transformar uma variável pode torná-lo linear; então a reta de mínimos quadrados pode modelá-lo.</p>
      <p>Uma cultura de bactérias foi contada a cada hora durante ${M.BACT.t.length - 1} horas. As contagens curvam-se para cima: cada hora multiplica a contagem em vez de somar a ela. Uma reta se ajusta mal, mesmo com <i>r</i> = ${M.FIT_RAW.r.toFixed(3)}: o gráfico de resíduos é uma curva nítida.</p>
      <p>Tome os logaritmos das contagens. O crescimento exponencial se torna linear: a figura passa de um gráfico para o outro. Em função de <i>t</i>, log<sub>10</sub>(contagem) é uma reta, <i>r</i> = ${LG.r.toFixed(3)}, e seus resíduos não mostram padrão.</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>Prever</b> exige desfazer a transformação. Em <i>t</i> = ${M.LOGT.at} horas: log<sub>10</sub>(contagem) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)}, logo contagem ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}. A inclinação diz que a contagem prevista é multiplicada por 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)} a cada hora.</p>
      <p>Outras curvas pedem outras transformações: log <i>y</i> contra log <i>x</i> retifica um modelo de <b>potência</b>, <i>y</i> = <i>ax<sup>b</sup></i>; uma raiz quadrada ou um inverso podem retificar outros. Escolha a transformação cujo gráfico de resíduos não mostre padrão.</p>`,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "De uma curva a uma reta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `${F.n} adultos: comprimento do fêmur em x, a variável explicativa; altura em y, a resposta. Um padrão forte, positivo e linear.`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "Uma reta de teste passando pelo ponto das médias (x̄, ȳ), girando. Toda reta que passa por esse ponto deixa resíduos que somam 0; os mínimos quadrados escolhem entre elas pela soma dos quadrados dos resíduos.", facts: s => [["inclinação atual", f(slope(s), 3)], ["inclinação de mínimos quadrados", L.b.toFixed(3)]] },
  squares: { text: "Cada quadrado vermelho tem o resíduo como lado, então sua área é o resíduo ao quadrado. Os mínimos quadrados tornam a área total a menor possível. Elevar ao quadrado trata igualmente pontos acima e abaixo e penaliza mais os erros grandes.", facts: s => [["área total atual", `${M.sse(slope(s)).toFixed(1)} cm²`], ["mínimo possível", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "A soma dos quadrados dos resíduos para cada inclinação de uma reta que passa por (x̄, ȳ). É uma parábola; seu ponto mais baixo é a inclinação de mínimos quadrados, b = r·s_y/s_x.", facts: s => [["inclinação atual", f(slope(s), 3)], ["soma atual", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `${M.SSE.toFixed(1)} cm² em b = ${L.b.toFixed(3)}`]] },
  real: { text: "Os pares reais: o fêmur de cada adulto com a altura desse adulto.", facts: () => [['r', R3]] },
  shuffled: { text: "As mesmas alturas, atribuídas aos fêmures em ordem aleatória. Qualquer relação real é desfeita, então o padrão que resta é só acaso.", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["r deste embaralhamento", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "A correlação de cada embaralhamento, um ponto para cada. O acaso sozinho dá valores espalhados em torno de 0; o r real, em vermelho, fica além de todos eles.", facts: () => [['shuffles', `${M.SHUF.k}`], ["maior |r| por acaso", M.SHUF_MAX.toFixed(2)], ["r real", R3]] },
  sideby: { text: "As contagens em cada lugar, uma barra para cada meio de transporte. É difícil comparar barras de grupos diferentes quando os grupos têm tamanhos distintos.", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "Cada lugar como 100%, dividido nas proporções de seus alunos que vão a pé ou de bicicleta (cinza), de ônibus (azul) e de carro (vermelho); a última barra reúne todos os alunos. Cortes em alturas diferentes: uma associação.", facts: () => [...C.rows.map((r, i) => [`${r}, de carro`, pc(M.COND[i][2])]), ["todos, de carro", pc(M.MARG[2])]] },
  mosaic: { text: "Cada coluna tem a largura da proporção de todos os alunos que vem do seu lugar; cada bloco tem a altura de uma proporção condicional dentro do lugar. Assim, a área de cada bloco é uma proporção conjunta do total de 300.", facts: () => [["rural (largura)", pc(M.ROWT[2] / M.TOT, 1)], ["de carro, entre rurais (altura)", pc(M.COND[2][2], 1)], ["rural e carro (área)", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "Comprimento do fêmur (explicativa) contra altura (resposta): uma associação forte, positiva e linear, sem outliers evidentes.", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "Forte, positiva e linear: os pontos ficam próximos de uma reta crescente.", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "Moderada, negativa e linear: os pontos descem da esquerda para a direita, com muita dispersão.", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "Uma relação curva forte com r próximo de 0. O r mede apenas associação linear: olhe sempre o gráfico.", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "Nenhuma associação: saber x não diz nada sobre y.", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "Cada adulto em escores z: (x − x̄)/s_x na horizontal, (y − ȳ)/s_y na vertical. Agora os eixos passam pelas médias.", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "Para cada ponto, o retângulo de (0, 0) a (z_x, z_y): sua área é o produto z_x·z_y, vermelha quando positivo (canto superior direito e inferior esquerdo), azul quando negativo.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["produtos somados", `${n}`], ["a soma deles", f(M.partSum(n), 3)], ["todos os 14", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "Os produtos somados até agora, divididos por n − 1. Quando todos entram, a barra fica em r.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["até agora", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "Os 14 adultos, em um quadro mais largo: espaço para ver onde os dados terminam.", facts: () => [["intervalo do fêmur", `${M.XR[0].toFixed(1)} a ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "A reta de mínimos quadrados. Contínua sobre o intervalo de x dos dados; tracejada além dele, onde as previsões são extrapolação.", facts: lineFacts },
  band: { text: "A reta mais e menos s, o desvio padrão dos resíduos: uma previsão típica erra por cerca de s.", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "De x até a reta e para o lado: a altura prevista ŷ. Cinza quando x está fora dos dados, onde a previsão é extrapolação.", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "dentro dos dados" : 'extrapolation']]; } },
  rpoints: { text: "Os dados e a reta de mínimos quadrados. O resíduo de cada ponto é sua distância vertical até a reta, y − ŷ.", facts: lineFacts },
  rods: { text: "Cada resíduo como uma haste vermelha de ŷ para cima ou para baixo até y. As hastes acima e abaixo da reta se equilibram: os resíduos somam 0.", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["soma dos resíduos", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "Cada resíduo contra x. Uma dispersão uniforme, sem padrão, em torno de 0: um modelo linear serve para esses dados.", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "Os 14 adultos, sem alteração.", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "A reta de mínimos quadrados só dos 14 adultos, para comparação.", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "A reta de mínimos quadrados dos 15 pontos, reajustada conforme o novo ponto se move. O quanto ela se afasta da reta cinza mede a influência do ponto.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "Um ponto extra. Bem à direita, tem alta alavancagem; abaixo da reta ali, é influente; perto de x̄ e alto, é um outlier com pouca influência na inclinação.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["b com ele", w.b.toFixed(3)], ["b sem ele", L.b.toFixed(3)]]; } },
  bact: { text: "As contagens a cada hora: crescimento por um fator a cada hora, então a curva sobe encurvada. Seus logaritmos ficam sobre uma reta.", facts: () => [['hours', `0 a ${M.BACT.t.length - 1}`], ["primeira contagem", `${M.BACT.y[0]}`], ["última contagem", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "A reta de mínimos quadrados ajustada ao que está no gráfico agora: as contagens, seus logaritmos ou uma mistura enquanto a figura passa de um para o outro.", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["r atual", w.r.toFixed(3)], ["r, contagens", M.FIT_RAW.r.toFixed(3)], ["r, log das contagens", LG.r.toFixed(3)]]; } },
  bactres: { text: "Os resíduos dessa reta. Para as contagens, uma curva em U: a reta é a forma errada. Para os logaritmos, nenhum padrão.", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};
