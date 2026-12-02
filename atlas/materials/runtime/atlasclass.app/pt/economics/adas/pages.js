// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.E, YF = E.YF, P0 = E.P0;
const n0 = v => Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(0);
const n1 = v => (v < 0 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const LO = M.LOW, HI = M.HIGH, ST2 = M.STAG, BOON = M.BOON, LR2 = M.LR2, B2 = M.BOOM2;
const KS = M.KS.toFixed(0), KT = n0(M.KT), MPC = M.MPC.toFixed(1), MPS = M.MPS.toFixed(1);
const D = p => M.demand(p);
// real GDP demanded at three price levels, part by part
const demandTable = `<table class="data"><tr><th>nível de preços</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>PIB real demandado</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Renda nacional e determinação de preços", sub: "demanda agregada e oferta agregada",
    body: `
      <p class="lede">O que determina o produto total da economia e seu nível de preços, e o que os afasta de onde deveriam estar?</p>
      <p>O <b>modelo DA–OA</b> responde com três curvas em um só gráfico: o <b>nível de preços</b> na vertical e o <b>PIB real</b> na horizontal. A <b>demanda agregada</b> (AD) é o que todos juntos querem comprar a cada nível de preços; a <b>oferta agregada de curto prazo</b> (SRAS) é o que as empresas produzem a cada nível de preços enquanto os salários estão fixos; a <b>oferta agregada de longo prazo</b> (LRAS) fica no <b>produto de pleno emprego</b>.</p>
      <p>A figura mostra uma economia hipotética com produto de pleno emprego de US$${YF} bilhões. O gasto cai e a AD se desloca para a esquerda: o equilíbrio desliza para baixo ao longo da SRAS até US$${LO.y} bilhões, e o trecho vermelho é um <b>hiato recessivo</b> de US$${n0(-LO.gap)} bilhões. O gasto se recupera e depois exagera: o produto passa do pleno emprego e chega a US$${HI.y} bilhões, um <b>hiato inflacionário</b>.</p>
      <p>O capítulo constrói cada curva (3.1–3.4), reúne as três (3.5–3.6), mostra como a economia fecha um hiato sozinha no longo prazo (3.7) e como os gastos e impostos do governo podem fechá-lo mais cedo (3.8–3.9). Na prova, você vai desenhar este gráfico mais do que qualquer outro.</p>`,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: "Demanda agregada e oferta agregada",
  },
  {
    kicker: '3.1', title: "Demanda agregada", sub: "por que a curva é decrescente",
    body: `
      <p class="lede">A <b>demanda agregada</b> é a quantidade total de PIB real que famílias, empresas, governo e estrangeiros querem comprar a cada nível de preços: <i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>.</p>
      <p>A AD tem inclinação negativa, mas não pelo mesmo motivo da demanda por um único produto: não existe substituto mais barato para <i>tudo</i>. Três efeitos fazem o gasto cair quando o nível geral de preços sobe:</p>
      <ul>
        <li><b>Efeito riqueza real.</b> Um nível de preços maior diminui o que o dinheiro e a poupança das pessoas conseguem comprar, então elas consomem menos (<i>C</i> cai).</li>
        <li><b>Efeito taxa de juros.</b> Com preços mais altos, as pessoas precisam de mais dinheiro para as mesmas compras; tomam mais emprestado e emprestam menos, então os juros sobem e o gasto sensível aos juros cai (principalmente <i>I</i>).</li>
        <li><b>Efeito taxa de câmbio</b> (efeito das compras externas). Os bens nacionais ficam mais caros em relação aos estrangeiros, então as exportações caem e as importações sobem (<i>NX</i> cai).</li>
      </ul>
      <p>Na economia hipotética (em US$ bilhões):</p>
      ${demandTable}
      <p>O ponto vermelho desliza ao longo da AD: uma mudança no nível de preços é um <b>movimento ao longo</b> da AD, nunca um deslocamento dela.</p>`,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: "O gasto responde ao nível de preços",
  },
  {
    kicker: '3.1', title: "O que desloca a demanda agregada", sub: "uma mudança no gasto a cada nível de preços",
    body: `
      <p class="lede">A AD <b>se desloca</b> quando <i>C</i>, <i>I</i>, <i>G</i> ou <i>NX</i> mudam por qualquer motivo que não seja o nível de preços.</p>
      <ul>
        <li><b>Consumo</b>: riqueza das famílias (preços de ações e de imóveis), confiança e expectativas do consumidor, endividamento das famílias, impostos sobre a renda pessoal e transferências.</li>
        <li><b>Investimento</b>: taxas de juros (definidas no mercado monetário, Capítulo 4), confiança das empresas e lucros esperados, impostos sobre empresas, novas tecnologias, quanta capacidade ociosa as empresas têm.</li>
        <li><b>Gastos do governo</b>: gastos com bens e serviços de todos os níveis de governo.</li>
        <li><b>Exportações líquidas</b>: renda no exterior (parceiros comerciais mais ricos compram mais das nossas exportações), taxas de câmbio (um dólar mais forte reduz <i>NX</i>), preferências.</li>
      </ul>
      <p>Mais gasto a cada nível de preços desloca a AD para a <b>direita</b>; menos gasto a desloca para a <b>esquerda</b>. Na figura, a AD se desloca US$${M.SHIFT} bilhões em cada sentido: para a esquerda, como quando a queda da confiança reduz o consumo e o investimento, e para a direita, como em um boom de gastos.</p>
      <p>Atenção às palavras de direção: um dólar mais forte é uma <i>redução</i> da AD; juros mais baixos, um <i>aumento</i>.</p>`,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: "AD se desloca para a esquerda e para a direita",
  },
  {
    kicker: '3.2', title: "O multiplicador dos gastos", sub: "um dólar de novo gasto vira vários dólares de renda",
    body: `
      <p class="lede">Todo novo gasto é renda de alguém. Essa pessoa gasta parte dela, que é renda de outra pessoa, e assim por diante: o gasto total sobe por um múltiplo da mudança inicial.</p>
      <p>A <b>propensão marginal a consumir</b>, PMgC = Δ<i>C</i>/Δ<i>RD</i>, é a parcela de cada dólar extra de renda disponível que é gasta; a <b>propensão marginal a poupar</b>, PMgS, é a parcela poupada. Cada dólar extra é uma coisa ou outra, então PMgC + PMgS = 1.</p>
      <p>Com PMgC = ${MPC}, o governo compra US$${M.DG} bilhões a mais. As rodadas de gasto, na figura como barras:</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>Cada uma é ${MPC} da anterior. Empilhadas, elas se aproximam de</p>
      <div class="eq">Δ PIB real = Δ<i>G</i> × 1/(1 − PMgC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p>O <b>multiplicador do gasto</b> é 1/(1 − PMgC) = 1/PMgS = ${KS}. Ele vale para qualquer mudança inicial no gasto: investimento, consumo ou exportações líquidas, e não só <i>G</i>. Uma PMgC maior significa rodadas posteriores maiores e um multiplicador maior.</p>
      <p>O multiplicador dá o deslocamento da AD: a mudança no PIB real se o nível de preços ficasse parado. É a <i>maior</i> mudança que o PIB real pode ter (3.8).</p>`,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: "Cada rodada é a PMgC vezes a anterior",
  },
  {
    kicker: '3.2', title: "Multiplicadores dos impostos e do orçamento equilibrado", sub: "uma mudança de impostos começa uma rodada menor",
    body: `
      <p class="lede">Uma redução de impostos aumenta a renda disponível, não o gasto. As famílias poupam parte dela antes de a primeira rodada começar, então o multiplicador é menor.</p>
      <p>Reduza os impostos em US$${M.DT} bilhões com PMgC = ${MPC}: as famílias gastam ${MPC} × ${M.DT} = US$${(M.MPC * M.DT).toFixed(0)} bilhões e poupam US$${(M.MPS * M.DT).toFixed(0)} bilhões (cinza). A partir daí as rodadas são como antes, então o total é ${(M.MPC * M.DT).toFixed(0)} × ${KS} = US$${M.DY_T.toFixed(0)} bilhões.</p>
      <div class="eq">multiplicador dos impostos = −PMgC/(1 − PMgC) = −PMgC/PMgS = −${MPC}/${MPS} = ${KT}</div>
      <p>Ele é negativo: um <i>aumento</i> de impostos reduz o PIB real. Seu valor absoluto é sempre uma unidade menor que o do multiplicador dos gastos (${KS} contra ${n0(-M.KT)}). Uma mudança nas <b>transferências</b> (seguro-desemprego, Previdência Social) funciona como uma mudança nos impostos com o sinal invertido: um aumento de US$${M.DT} bilhões nas transferências eleva o PIB real em US$${M.DY_T.toFixed(0)} bilhões.</p>
      <p><b>Orçamento equilibrado.</b> Aumente <i>G</i> e os impostos no mesmo valor, US$${M.DG} bilhões: +${M.DY_G.toFixed(0)} do gasto, −${M.DY_T.toFixed(0)} dos impostos, então o PIB real sobe US$${M.DY_BB.toFixed(0)} bilhões, exatamente a variação de <i>G</i>. O <b>multiplicador do orçamento equilibrado</b> é 1.</p>`,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: "Um corte de impostos, em parte poupado",
  },
  {
    kicker: '3.3', title: "Oferta agregada de curto prazo", sub: "salários rígidos a fazem ser crescente",
    body: `
      <p class="lede">A <b>oferta agregada de curto prazo</b> é a quantidade de PIB real que as empresas produzem a cada nível de preços, em um período em que alguns preços de insumos, sobretudo os salários nominais, são fixos.</p>
      <p>Os salários são definidos por contratos e mudam devagar: são <b>rígidos</b>. Quando o nível de preços sobe de ${P0} para ${M.SR.hi}, as empresas vendem por mais enquanto o salário nominal fica em ${M.W0}. Cada unidade é mais lucrativa e o trabalho fica mais barato em relação ao que produz (o <b>salário real</b> cai para ${M.realW(M.SR.hi).toFixed(1)}), então as empresas contratam e produzem mais: US$${M.srY(M.SR.hi).toFixed(0)} bilhões em vez de US$${YF} bilhões. Quando os preços caem, ocorre o inverso.</p>
      <p>A SRAS <b>se desloca</b> quando o custo de produzir cada nível de produto muda:</p>
      <ul>
        <li><b>Preços dos insumos</b>: salários nominais, energia, matérias-primas. Custos maiores deslocam a SRAS para a esquerda.</li>
        <li><b>Produtividade</b>: mais produto por trabalhador reduz o custo por unidade; SRAS para a direita.</li>
        <li><b>Expectativas de inflação</b>: se os trabalhadores esperam preços mais altos, negociam salários mais altos; SRAS para a esquerda.</li>
        <li><b>Ação do governo sobre os produtores</b>: impostos sobre empresas e regulação (esquerda), subsídios (direita).</li>
      </ul>
      <p>Um deslocamento repentino é um <b>choque de oferta</b> (3.6). Um deslocamento para a esquerda é uma <i>diminuição</i> da SRAS, mesmo que a curva pareça mais alta.</p>`,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: "Os preços mudam; o salário fica fixo",
  },
  {
    kicker: '3.4', title: "Oferta agregada de longo prazo", sub: "vertical no produto de pleno emprego",
    body: `
      <p class="lede">No longo prazo, todos os preços, inclusive os salários, têm tempo para se ajustar. Então o nível de preços já não altera quanto se produz: a <b>LRAS</b> é vertical.</p>
      <p>Sua posição é o <b>produto de pleno emprego</b> (produto potencial, <i>Y</i><sub>F</sub>): o que a economia produz com seus recursos e sua tecnologia quando o desemprego está na <b>taxa natural</b>. Aqui, US$${YF} bilhões. Dobre todos os preços e todos os salários, e as empresas não terão motivo para produzir mais.</p>
      <p>A LRAS e a <b>curva de possibilidades de produção</b> (Capítulo 1) dizem a mesma coisa. Um ponto na PPC usa todos os recursos plenamente: produto na LRAS. Um ponto dentro da PPC deixa recursos ociosos: produto à esquerda da LRAS, um hiato recessivo.</p>
      <p>O que desloca a PPC para fora desloca a LRAS para a direita: mais ou melhor <b>trabalho</b> (população, educação e treinamento: capital humano), mais <b>capital físico</b>, melhor <b>tecnologia</b>, mais <b>recursos naturais</b>. Na figura, o produto potencial cresce ${(100 * M.GROW).toFixed(0)}%, de US$${YF} para US$${M.YF2.toFixed(0)} bilhões. Isso é <b>crescimento econômico</b>; o Capítulo 5 volta ao que o causa.</p>
      <p>Mudanças na AD ou na SRAS movem o produto de curto prazo; só mudanças na capacidade da economia movem a LRAS.</p>`,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: "Crescimento: a FPP se expande, a LRAS vai para a direita",
  },
  {
    kicker: '3.5', title: "Equilíbrio no modelo AD–AS", sub: "curto e longo prazo, e o hiato do produto",
    body: `
      <p class="lede">O <b>equilíbrio de curto prazo</b> está onde AD cruza SRAS: ele define o nível de preços e o PIB real. Quando esse ponto também está sobre LRAS, a economia está em <b>equilíbrio de longo prazo</b>.</p>
      <p>A economia começa aí: nível de preços ${P0}, PIB real US$${YF} bilhões, desemprego na taxa natural. Então:</p>
      <ul>
        <li>Produto de equilíbrio <b>abaixo</b> de <i>Y</i><sub>F</sub>: um hiato <b>recessivo</b> (negativo) <b>do produto</b>. Em US$${LO.y} bilhões, o hiato é ${LO.y} − ${YF} = −US$${n0(-LO.gap)} bilhões, ${n0(-100 * LO.gap / YF)}% do potencial. O desemprego está acima da taxa natural.</li>
        <li>Produto de equilíbrio <b>acima</b> de <i>Y</i><sub>F</sub>: um hiato <b>inflacionário</b> (positivo). Em US$${HI.y} bilhões, +US$${n0(HI.gap)} bilhões. O desemprego está abaixo da taxa natural e os preços sofrem pressão de alta.</li>
      </ul>
      <p><b>Como desenhar na prova.</b> Nomeie os eixos (nível de preços; PIB real ou produto real), as curvas AD, SRAS e LRAS, e o nível de preços e o produto de equilíbrio nos eixos (PL<sub>1</sub>, <i>Y</i><sub>1</sub>), com <i>Y</i><sub>F</sub> sob LRAS. Um hiato recessivo mostra <i>Y</i><sub>1</sub> à esquerda de <i>Y</i><sub>F</sub>; um hiato inflacionário, à direita.</p>`,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: "O hiato em relação ao pleno emprego",
  },
  {
    kicker: '3.6', title: "Choques de demanda", sub: "a AD se move; preços e produto se movem juntos",
    body: `
      <p class="lede">Quando a AD se desloca, o equilíbrio desliza ao longo da SRAS: o nível de preços e o PIB real se movem no <b>mesmo</b> sentido.</p>
      <table class="data"><tr><th></th><th>nível de preços</th><th>PIB real</th><th>desemprego</th></tr>
        <tr><td>AD para a esquerda (queda do gasto)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>sobe</td></tr>
        <tr><td>AD para a direita (alta do gasto)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>cai</td></tr></table>
      <p>Um aumento da AD que empurra os preços para cima é <b>inflação de demanda</b>. Note que a AD se moveu US$${M.SHIFT} bilhões, mas o PIB real apenas US$${n0(HI.gap)} bilhões: como a SRAS é inclinada para cima, parte do gasto extra vai para preços mais altos.</p>
      <p>Responda a questões de AD–AS como uma cadeia: o evento → qual curva, em que sentido → o novo nível de preços, PIB real e desemprego. Uma queda da bolsa: a riqueza cai → o consumo cai → AD para a esquerda → nível de preços menor, PIB real menor, desemprego maior.</p>
      <p>No curto prazo, a inflação e o desemprego se movem em sentidos opostos após um choque de demanda; o Capítulo 5 representa isso como a curva de Phillips de curto prazo.</p>`,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: "Preços e produto, juntos",
  },
  {
    kicker: '3.6', title: "Choques de oferta", sub: "a SRAS se move; preços e produto se afastam",
    body: `
      <p class="lede">Quando a SRAS se desloca, o equilíbrio desliza ao longo da AD: o nível de preços e o PIB real se movem em sentidos <b>opostos</b>.</p>
      <p>Um <b>choque de oferta negativo</b>, como um salto nos preços do petróleo, eleva os custos a todos os níveis de produto: a SRAS se desloca para a esquerda. Na figura, o nível de preços sobe de ${P0} para ${ST2.p} enquanto o PIB real cai para US$${ST2.y} bilhões. Preços subindo e produto caindo ao mesmo tempo é a <b>estagflação</b>; a inflação é de <b>custos</b>.</p>
      <p>O caso mais conhecido: o embargo de petróleo árabe contra os Estados Unidos começou em outubro de 1973, e em janeiro de 1974 o petróleo custava quase quatro vezes mais do que antes. Uma recessão durou de novembro de 1973 a março de 1975, com inflação de dois dígitos em 1974; o desemprego chegou a 9.0% em maio de 1975.</p>
      <p>Um <b>choque de oferta positivo</b> (energia mais barata, um salto na produtividade) desloca a SRAS para a direita: preços menores <i>e</i> mais produto, aqui ${BOON.p} e US$${BOON.y} bilhões.</p>
      <p><b>As duas curvas ao mesmo tempo.</b> Se a AD se desloca para a direita enquanto a SRAS se desloca para a esquerda, o nível de preços com certeza sobe, mas o PIB real pode subir ou cair: depende de qual deslocamento é maior. Quando os dois efeitos sobre uma variável entram em conflito, a variação é <b>indeterminada</b> sem mais informações.</p>`,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: "Estagflação",
  },
  {
    kicker: '3.7', title: "Autoajuste de longo prazo", sub: "os salários se ajustam e a economia volta à LRAS",
    body: `
      <p class="lede">Deixada sozinha, uma economia em hiato volta ao produto de pleno emprego, porque no longo prazo os salários nominais e outros preços de insumos se ajustam.</p>
      <p><b>Um hiato recessivo.</b> A AD cai; o produto é de US$${LO.y} bilhões e o desemprego é alto. Com muitos trabalhadores procurando emprego, os salários nominais acabam caindo. Custos menores deslocam a SRAS para a direita, até o equilíbrio voltar à LRAS: PIB real de US$${LR2.y} bilhões novamente, a um nível de preços menor, ${LR2.p}.</p>
      <p><b>Um hiato inflacionário.</b> Então a AD se recupera: a partir da nova SRAS, o produto ultrapassa e chega a US$${B2.y} bilhões. O trabalho é escasso, então os salários nominais sobem; a SRAS se desloca para a esquerda até o produto voltar a US$${YF} bilhões, com o nível de preços em ${P0}.</p>
      <p>De qualquer modo, o longo prazo termina na LRAS. Um choque de demanda muda o nível de preços de forma permanente, mas não o produto real.</p>
      <p>O problema é o tempo. Os salários demoram a cair: os trabalhadores resistem a cortes e os contratos duram anos, então uma recessão pode durar muito antes de se corrigir sozinha. Esse atraso é o argumento a favor da política econômica (3.8).</p>`,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: "A SRAS volta a se alinhar à LRAS",
  },
  {
    kicker: '3.8', title: "Política fiscal", sub: "gastos e impostos do governo, direcionados ao hiato",
    body: `      <p class="lede">A <b>política fiscal</b> é o uso dos gastos do governo, dos impostos e das transferências para deslocar a DA. A política fiscal <b>discricionária</b> é uma mudança deliberada, feita por nova lei: nos Estados Unidos, pelo Congresso e pelo Presidente.</p>
      <ul>
        <li><b>Expansionista</b>, para um hiato recessivo: aumentar <i>G</i>, cortar impostos, aumentar transferências. A DA se desloca para a direita: PIB real sobe, desemprego cai, nível de preços sobe.</li>
        <li><b>Contracionista</b>, para um hiato inflacionário: cortar <i>G</i>, aumentar impostos, cortar transferências. A DA se desloca para a esquerda: o nível de preços cai (ou a inflação diminui), o PIB real cai.</li>
      </ul>
      <p>Na figura, a economia começa em um hiato recessivo em US$${LO.y} bilhões. Os gastos do governo aumentam em US$${M.POLICY_G.toFixed(0)} bilhões; com um multiplicador de ${KS}, a DA se desloca para a direita em ${KS} × ${M.POLICY_G.toFixed(0)} = US$${M.SHIFT} bilhões, de volta ao pleno emprego. Depois, um boom abre um hiato inflacionário, e um corte em <i>G</i> do mesmo tamanho o fecha.</p>
      <p>A política expansionista geralmente aumenta o <b>déficit orçamentário</b> do governo (gastos menos arrecadação) ou reduz um superávit; a política contracionista faz o contrário.</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: "A política desloca a AD até a LRAS",
  },
  {
    kicker: '3.8', title: "De que tamanho deve ser a mudança?", sub: "o hiato dividido pelo multiplicador",
    body: `      <p class="lede">Para fechar um hiato, a mudança nos gastos ou nos impostos é o hiato dividido pelo multiplicador correto.</p>
      <p>Um hiato recessivo de US$${n0(-LO.gap)} bilhões, PMgC = ${MPC}:</p>
      <ul>
        <li><b>Com <i>G</i></b>: ${n0(-LO.gap)} ÷ ${KS} = um aumento de US$${M.GAP_MIN.toFixed(0)} bilhões.</li>
        <li><b>Com impostos</b>: ${n0(-LO.gap)} ÷ ${n0(-M.KT)} = um corte de US$${(-LO.gap / -M.KT).toFixed(0)} bilhões. É preciso uma mudança maior, porque parte de um corte de impostos é poupada.</li>
      </ul>
      <p>Essas são as respostas que o exame AP espera, e ele costuma pedir a mudança <b>mínima</b>. Essa palavra importa: o multiplicador supõe que o nível de preços não muda. Com uma OACP de inclinação positiva, parte do deslocamento da DA eleva preços em vez do produto, então a DA da figura precisa se mover US$${M.SHIFT} bilhões (Δ<i>G</i> = US$${M.POLICY_G.toFixed(0)} bilhões) para aumentar o PIB real em US$${n0(-LO.gap)} bilhões. Pelo mesmo motivo, o multiplicador dá a mudança <b>máxima</b> no PIB real decorrente de uma mudança nos gastos.</p>
      <p>As <b>defasagens</b> enfraquecem a política discricionária: leva tempo para perceber o hiato, aprovar uma lei e os gastos acontecerem. Até lá, o hiato pode ter mudado.</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: "ΔG e o deslocamento que ele provoca",
  },
  {
    kicker: '3.9', title: "Estabilizadores automáticos", sub: "política fiscal que não exige nova lei",
    body: `      <p class="lede">Os <b>estabilizadores automáticos</b> são impostos e transferências que se movem contra o ciclo econômico por conta própria, sob leis já existentes.</p>
      <ul>
        <li><b>Impostos de renda progressivos.</b> Quando a renda sobe, uma parte maior de cada dólar extra é tributada, então a arrecadação sobe mais rápido que a renda em um boom e cai mais rápido em uma recessão.</li>
        <li><b>Transferências</b>, como o seguro-desemprego e o auxílio alimentação (SNAP): mais pessoas se qualificam em uma recessão, menos em um boom.</li>
      </ul>
      <p>Em uma recessão, os impostos caem e as transferências sobem, então a renda disponível, e os gastos que dependem dela, caem menos que o produto. Em um boom, ocorre o inverso e os gastos são contidos. Cada rodada do multiplicador vaza para os impostos ou volta como transferências, então o multiplicador é menor e toda oscilação é mais branda.</p>
      <p>Na figura, um ciclo hipotético: o cinza mostra quanto o PIB real oscilaria sem os estabilizadores, o preto quanto oscila com eles. Quando a economia cai abaixo de <i>Y</i><sub>F</sub>, os impostos arrecadados (vermelho) caem e as transferências (azul) sobem.</p>
      <p>Eles agem sem defasagem de decisão, mas apenas <b>suavizam</b> um hiato; não o fecham. Também fazem o déficit orçamentário crescer nas recessões e diminuir nos booms sem nenhuma votação.</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: "Agindo contra o ciclo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [["PIB real", `US$${q.y.toFixed(0)} bi`], ["nível de preços", q.p.toFixed(1)], ["hiato do produto", `${n0(q.gap)} (US$ bi)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `Oferta agregada de longo prazo: vertical no produto de pleno emprego. No longo prazo, salários e preços se ajustam totalmente, então o produto é determinado por recursos e tecnologia, não pelo nível de preços.`, facts: () => [['Y_F', `US$${YF} bi`], ['unemployment', "na taxa natural"]] };
const adPlate = sA => [["deslocamento da AD", `${n0(sA / E.b)} (US$ bi)`]];
const srPlate = sS => [["deslocamento da SRAS", `${n0(-sS / E.d)} (US$ bi)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: "Demanda agregada. Ela se desloca para a esquerda quando os gastos caem a todos os níveis de preços (menor riqueza ou confiança, um dólar mais forte) e para a direita quando sobem.", facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: "Oferta agregada de curto prazo, inalterada nesta página: os choques aqui são de demanda.", facts: () => [['slope', `${E.d} por US$ bi`]] },
  gap: { text: "O equilíbrio de curto prazo (azul) onde a DA cruza a OACP; em vermelho, sua distância ao produto de pleno emprego: o hiato do produto. O intervalo azul no eixo de preços é a variação do nível de preços em relação a 100.", facts: s => eqFacts(open(s)) },
  adcurve: { text: "Demanda agregada: o PIB real demandado a cada nível de preços. Ela é decrescente por causa dos efeitos riqueza, taxa de juros e taxa de câmbio.", facts: () => [["no NP 100", `US$${M.yOf(100).toFixed(0)} bi`], ["cada ponto do NP", `−US$${(1 / E.b).toFixed(0)} bi`]] },
  slide: { text: "Um movimento ao longo da DA: só o nível de preços mudou. Um deslocamento da DA exige uma mudança nos gastos a todos os níveis de preços.", facts: s => { const p = M.whyP(M.clk(s, 'why')); return [["nível de preços", p.toFixed(1)], ["PIB real demandado", `US$${M.yOf(p).toFixed(0)} bi`]]; } },
  spend: { text: "O PIB real demandado, parte por parte. G é fixo; C cai com o nível de preços pelo efeito riqueza, I pelo efeito taxa de juros, XL pelo efeito taxa de câmbio.", facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `O governo compra US$${M.DG} bilhões a mais (vermelho). Isso é renda para alguém, que gasta ${MPC} dela; e assim por diante, cada rodada ${MPC} da anterior. A pilha se aproxima de ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["total até agora", `US$${M.sumG(Math.max(n, 0)).toFixed(1)} bi`], ['multiplier', KS]]; } },
  taxcut: { text: `Um corte de impostos de US$${M.DT} bilhões. As famílias poupam ${MPS} dele (cinza) e gastam ${(M.MPC * M.DT).toFixed(0)}; as rodadas seguem então como no caso dos gastos. A pilha se aproxima de ${M.DY_T.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["total até agora", `US$${M.sumT(Math.max(n, 0)).toFixed(1)} bi`], ["multiplicador dos impostos", KT]]; } },
  balanced: { text: `G e impostos sobem juntos US$${M.DG} bilhões: os gastos adicionam ${M.DY_G.toFixed(0)}, os impostos retiram ${M.DY_T.toFixed(0)}. O PIB real sobe pela variação de G: um multiplicador do orçamento equilibrado igual a 1.`, facts: () => [["de G", `+${M.DY_G.toFixed(0)}`], ["dos impostos", `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: "Oferta agregada de curto prazo: crescente, porque os salários nominais e alguns outros preços de insumos ficam fixos por um tempo.", facts: () => [['slope', `${E.d} por US$ bi`], ["no NP 100", `US$${YF} bi`]] },
  srlras: lrasPlate,
  srpoint: { text: "Um movimento ao longo da OACP: o nível de preços muda enquanto o salário nominal não muda, então o produto muda.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["nível de preços", p.toFixed(1)], ["PIB real ofertado", `US$${M.srY(p).toFixed(0)} bi`]]; } },
  wages: { text: "Preço de venda das empresas (azul) e o que elas pagam aos trabalhadores (cinza). No curto prazo o salário fica travado, então o salário real, W/P, se move contra o nível de preços.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["nível de preços", p.toFixed(1)], ["salário nominal", `${M.W0}`], ["salário real", M.realW(p).toFixed(1)]]; } },
  ppc: { text: "A curva de possibilidades de produção. Um ponto sobre ela usa todos os recursos plenamente, a versão da CPP para o produto na OALP.", facts: () => [["sobre a curva", "pleno emprego"], ["dentro dela", "um hiato recessivo"]] },
  growth: { text: "Crescimento: mais trabalho, capital, capital humano, recursos naturais ou melhor tecnologia empurram a CPP para fora e a OALP para a direita, juntas.", facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [["produto potencial", `US$${(YF + (M.YF2 - YF) * u).toFixed(0)} bi`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: "Demanda agregada, inalterada: um choque de oferta move o equilíbrio ao longo dela.", facts: () => [["no NP 100", `US$${YF} bi`]] },
  shsras: { text: "A OACP, deslocada por um choque de oferta: para a esquerda quando os custos sobem (salto no preço do petróleo), para a direita quando caem.", facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: "Um choque de oferta negativo: nível de preços maior e produto menor, estagflação. Um positivo: nível de preços menor e produto maior.", facts: s => eqFacts(shock(s)) },
  adjad: { text: "Demanda agregada: ela cai, abrindo um hiato recessivo; depois se recupera, abrindo um hiato inflacionário.", facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: "A OACP se move conforme os salários nominais se ajustam: para a direita quando o desemprego é alto e os salários caem, para a esquerda quando o trabalho é escasso e os salários sobem. Ela para quando o produto volta ao pleno emprego.", facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: "O equilíbrio. Todo ajuste termina na OALP; só o nível de preços fica alterado.", facts: s => eqFacts(adj(s)) },
  fisad: { text: `Demanda agregada, movida pela política: cada US$ 1 de G a move US$${KS}. A política busca colocar o equilíbrio na OALP.`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: "Oferta agregada de curto prazo, inalterada pela política fiscal aqui.", facts: () => [['slope', `${E.d} por US$ bi`]] },
  fiseq: { text: "O equilíbrio e seu hiato: a política fiscal desloca a DA até o hiato ser fechado.", facts: s => eqFacts(fis(s)) },
  gcol: { text: `A variação nos gastos do governo. +${M.POLICY_G.toFixed(0)} é expansionista, −${M.POLICY_G.toFixed(0)} é contracionista.`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))} (US$ bi)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: "PIB real ao longo de um ciclo econômico hipotético. Cinza: as oscilações sem estabilizadores automáticos. Preto: com eles, mais brandas.", facts: () => [["oscilação sem", `±US$${M.STAB.amp} bi`], ["oscilação com", `±US$${(M.STAB.amp * M.STAB.damp).toFixed(0)} bi`]] },
  now: { text: "Onde a economia está agora no ciclo: seu hiato do produto determina os impostos e as transferências.", facts: s => [["hiato do produto", `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))} (US$ bi)`]] },
  stabilizers: { text: "Impostos arrecadados (vermelho) e transferências pagas (azul), como variações em relação ao pleno emprego. Em uma recessão os impostos caem e as transferências sobem; em um boom, o inverso. Não é preciso nenhuma lei nova.", facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))} (US$ bi)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))} (US$ bi)`]]; } },
};
