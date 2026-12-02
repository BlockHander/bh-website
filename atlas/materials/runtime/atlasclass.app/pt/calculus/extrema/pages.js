// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = v => (v < 0 ? '−' : '') + +Math.abs(v).toFixed(3);      // short exact-looking numbers: 4.125, 5, 0.845
const sgn = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '0';
const I = s => tex.inline(s);
const D = s => `<div class="eq">${tex(s)}</div>`;
const R = String.raw;
const [c1, c2] = M.MC;
const hmin = M.h(M.HC);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Análise de funções", sub: "o que as derivadas dizem",
    body: `
      <p class="lede">A derivada é a inclinação de uma função. Leia o sinal dela e você sabe onde a função cresce e decresce; leia o sinal da segunda derivada e você sabe para que lado ela se curva.</p>
      <p>A maior parte deste capítulo lê uma única função, empilhada acima de suas derivadas primeira e segunda:</p>
      ${D(R`\begin{aligned} f(x) &= x^3 - 6x^2 + 9x + 1 \\ f'(x) &= 3(x - 1)(x - 3) \\ f''(x) &= 6x - 12 \end{aligned}`)}
      <p>Onde ${I(R`f'`)} é zero, ${I('f')} é plana: um pico em (${M.MAX[0]}, ${M.MAX[1]}) e um vale em (${M.MIN[0]}, ${M.MIN[1]}). Onde ${I(R`f''`)} muda de sinal, ${I('f')} muda a forma como se curva: em (${M.INFL[0]}, ${M.INFL[1]}). As linhas verticais ligam cada característica à sua causa.</p>
      <p>O capítulo termina com a recompensa: o maior terreno que uma cerca pode envolver, a maior caixa que uma folha pode formar ao ser dobrada e o ponto mais alto de uma curva que não é uma função.</p>`,
    cam: { target: [SC.stack + 0.3, 7.2, 0], az: -24, el: 8, dist: 46 }, lit: 'stackNow', look: {}, scene: 'stack',
    fig: "Uma função acima de suas derivadas",
  },
  {
    kicker: '5.1', title: "O Teorema do Valor Médio", sub: "em algum ponto, o instante coincide com a média",
    body: `
      <p class="lede">Se ${I('f')} é contínua em ${I("[a, b]")} e derivável em ${I("(a, b)")}, então em algum ${I('c')} entre eles, a tangente é paralela à secante:</p>
      ${D(R`f'(c) = \frac{f(b) - f(a)}{b - a}`)}
      <p>Em ${I(`[${M.MA}, ${M.MB}]`)} a secante azul vai de (${M.MA}, ${M.f(M.MA)}) a (${M.MB}, ${M.f(M.MB)}), com inclinação ${I(R`\tfrac{${M.f(M.MB)} - ${M.f(M.MA)}}{${M.MB} - ${M.MA}} = ${M.MS}`)}. Fazendo ${I(R`3c^2 - 12c + 9 = ${M.MS}`)}:</p>
      ${D(R`c = 2 \pm \tfrac{2}{\sqrt3} \approx ${f2(c1, 3)},\ ${f2(c2, 3)}`)}
      <p>Ambos estão no interior, então aqui há dois. O teorema garante pelo menos um; não diz onde.</p>
      <p>O <b>teorema de Rolle</b> é o caso horizontal: se também ${I('f(a) = f(b)')}, então existe algum ${I(R`f'(c) = 0`)}. Aqui ${I(`f(${M.RA}) = f(${M.RB}) = ${M.f(M.RA)}`)}, e ${I(R`f'(1) = 0`)}.</p>
      <p>As condições importam: ${I('|x|')} em ${I('[-1, 1]')} tem extremos iguais, mas um bico, e nenhuma tangente horizontal em lugar algum.</p>`,
    cam: { target: [SC.mvt, 3.1, 0], az: -8, el: 5, dist: 25 }, lit: 'mvtTan', look: {}, scene: 'mvt',
    fig: "Secante e tangentes paralelas",
  },
  {
    kicker: '5.2', title: "Valores extremos", sub: "globais e locais, e onde procurar",
    body: `
      <p class="lede">Um máximo <b>absoluto</b> (global) é o maior valor em todo o domínio considerado. Um máximo <b>relativo</b> (local) é o maior apenas entre valores vizinhos. Os mínimos seguem o mesmo raciocínio.</p>
      <p><b>O Teorema do Valor Extremo.</b> Uma função contínua em um intervalo fechado ${I("[a, b]")} tem um máximo absoluto e um mínimo absoluto nele. As duas condições contam: em toda a reta real esta ${I('f')} não tem nenhum dos dois, pois vai a ${I(R`\pm\infty`)}.</p>
      <p>Extremos só podem ocorrer em um <b>ponto crítico</b>, um ${I('x')} interior onde ${I(R`f'(x) = 0`)} ou ${I(R`f'(x)`)} não existe, ou em um extremo do intervalo. Para a nossa ${I('f')}:</p>
      ${D(R`f'(x) = 3(x - 1)(x - 3)`)}
      <p>é zero em ${I("x = 1")} e ${I("x = 3")}, os pontos críticos. Em ${I(`[${M.EA}, ${M.EB}]`)} a reta azul descendente toca o gráfico primeiro na altura ${M.f(M.C1)} (o máximo absoluto, em ${I("x = 1")}) e por último em ${M.f(M.C2)} (o mínimo absoluto, em ${I("x = 3")}). Cada um também é um extremo relativo.</p>
      <p>Um ponto crítico é apenas um candidato: ${I(R`f'`)} pode ser zero sem haver extremo (5.4).</p>`,
    cam: { target: [SC.evt, 3.1, 0], az: 7, el: 5, dist: 25 }, lit: 'interval', look: {}, scene: 'evt',
    fig: `f em [${M.EA}, ${M.EB}]`,
  },
  {
    kicker: '5.3', title: "Crescente e decrescente", sub: "o sinal de f′",
    body: `
      <p class="lede">Se ${I(R`f'(x) > 0`)} em um intervalo, ${I('f')} é crescente nele; se ${I(R`f'(x) < 0`)}, é decrescente. A reta tangente sobe ou desce, e sua inclinação é a altura de ${I(R`f'`)}.</p>
      <p>Para achar os intervalos, encontre onde ${I(R`f'`)} é zero ou não existe e teste um ponto em cada trecho. ${I(R`f'`)} só pode mudar de sinal nesses pontos.</p>
      <table class="data">
        <tr><th>intervalo</th><th>teste</th><th>${I(R`f'`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>${I(`f'(0) = ${M.df(0)}`)}</td><td>+</td><td>crescente</td></tr>
        <tr><td>${I("1 < x < 3")}</td><td>${I(`f'(2) = ${M.df(2)}`)}</td><td>−</td><td>decrescente</td></tr>
        <tr><td>${I("x > 3")}</td><td>${I(`f'(4) = ${M.df(4)}`)}</td><td>+</td><td>crescente</td></tr>
      </table>
      <p>Então ${I('f')} cresce em ${I(R`(-\infty, 1]`)} e ${I(R`[3, \infty)`)} e decresce em ${I('[1, 3]')}. O azul indica subida e o vermelho, descida, acima e abaixo.</p>
      <p>No exame AP, justifique com o sinal: “${I('f')} é decrescente em ${I('(1, 3)')} porque ${I(R`f'(x) < 0`)} nesse intervalo.”</p>`,
    cam: { target: [SC.inc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'incNow', look: {}, scene: 'inc',
    fig: "O sinal de f′",
  },
  {
    kicker: '5.4', title: "O teste da primeira derivada", sub: "o sinal muda?",
    body: `
      <p class="lede">Em um ponto crítico ${I('c')}, observe o sinal de ${I(R`f'`)} dos dois lados. De + para −, ${I('f')} tem um máximo relativo; de − para +, um mínimo relativo; sem mudança, nenhum dos dois.</p>
      <p>Tome ${I(R`g(x) = \tfrac{x^4 - 4x^3}{9}`)}, então</p>
      ${D(R`g'(x) = \frac{4x^2(x - 3)}{9}`)}
      <p>zero em ${I("x = 0")} e ${I("x = 3")}. Teste cada trecho:</p>
      <table class="data">
        <tr><th></th><th>${I("x < 0")}</th><th>${I("0 < x < 3")}</th><th>${I("x > 3")}</th></tr>
        <tr><td>${I(R`g'`)}</td><td>${I(`g'(-1) = ${g(M.dg(-1))}`)}</td><td>${I(`g'(1) = ${g(M.dg(1))}`)}</td><td>${I(`g'(4) = ${g(M.dg(4))}`)}</td></tr>
        <tr><td>sinal</td><td>−</td><td>−</td><td>+</td></tr>
      </table>
      <p>Em ${I("x = 0")} a tangente é horizontal, mas ${I('g')} decresce antes e depois: não há extremo. Em ${I("x = 3")}, ${I(R`g'`)} passa de − para +, então ${I('g')} tem um mínimo relativo, ${I(`g(3) = ${M.g(3)}`)}.</p>
      <p>Justifique com estas palavras: “${I('g')} tem um mínimo relativo em ${I("x = 3")} porque ${I(R`g'`)} muda de negativa para positiva nesse ponto.” Dizer “${I(R`g'(3) = 0`)}” não basta.</p>`,
    cam: { target: [SC.fdt + 0.1, 4.9, 0], az: 6, el: 4, dist: 35 }, lit: 'fdtMin', look: {}, scene: 'fdt',
    fig: "Mudanças de sinal de g′",
  },
  {
    kicker: '5.5', title: "O teste dos candidatos", sub: "extremos absolutos em um intervalo fechado",
    body: `
      <p class="lede">Em um intervalo fechado, o Teorema do Valor Extremo garante um máximo e um mínimo absolutos, e eles só podem estar em pontos críticos ou nas extremidades. Então liste esses candidatos, calcule os valores e compare.</p>
      <p>Tome ${I(R`h(x) = x - 2\sin x`)} em ${I(R`[0, \pi]`)}. Então ${I(R`h'(x) = 1 - 2\cos x = 0`)} quando ${I(R`\cos x = \tfrac12`)}, em ${I(R`x = \tfrac{\pi}{3}`)}.</p>
      <table class="data">
        <tr><th>candidato</th><th>${I('h(x)')}</th></tr>
        <tr><td>${I("x = 0")} (extremidade)</td><td>${I(`${g(M.h(0))}`)}</td></tr>
        <tr><td>${I(R`x = \tfrac{\pi}{3}`)} (crítico)</td><td>${I(R`\tfrac{\pi}{3} - \sqrt3 \approx ${f2(hmin, 3)}`)}</td></tr>
        <tr><td>${I(R`x = \pi`)} (extremidade)</td><td>${I(R`\pi \approx ${f2(M.HB, 3)}`)}</td></tr>
      </table>
      <p>O máximo absoluto é ${I(R`\pi`)}, na extremidade ${I(R`x = \pi`)}, onde ${I(R`h'`)} nem é zero. O mínimo absoluto é ${I(R`\tfrac{\pi}{3} - \sqrt3`)}, em ${I(R`x = \tfrac{\pi}{3}`)}. As barras são as três alturas.</p>
      <p>Não é preciso tabela de sinais: só os valores. Esquecer uma extremidade é o erro clássico.</p>`,
    cam: { target: [SC.cand + 0.2, 1.5, 0], az: -10, el: 8, dist: 26 }, lit: 'candidates', look: {}, scene: 'cand',
    fig: "Três candidatos",
  },
  {
    kicker: '5.6', title: "Concavidade", sub: "para que lado o gráfico se curva",
    body: `
      <p class="lede">${I('f')} é <b>côncava para cima</b> onde ${I(R`f'`)} é crescente: as inclinações aumentam e o gráfico fica acima de suas tangentes. É <b>côncava para baixo</b> onde ${I(R`f'`)} é decrescente. Portanto, o sinal de ${I(R`f''`)} decide.</p>
      ${D(R`f''(x) = 6x - 12\ \begin{cases} < 0, & x < 2 \\ > 0, & x > 2 \end{cases}`)}
      <p>então ${I('f')} é côncava para baixo em ${I(R`(-\infty, 2)`)} e côncava para cima em ${I(R`(2, \infty)`)}.</p>
      <p>Um <b>ponto de inflexão</b> é onde ${I('f')} é contínua e a concavidade muda: aqui, ${I(`(${M.INFL[0]}, ${M.INFL[1]})`)}. A região sombreada entre a curva e sua tangente troca de lado quando o ponto passa por ela.</p>
      <p>${I(R`f''(c) = 0`)} sozinho não basta. Para ${I("y = x^4")}, ${I(R`y''(0) = 0`)}, mas ${I(R`y'' = 12x^2 \ge 0`)} dos dois lados: côncava para cima em todo o domínio, sem ponto de inflexão. Como nos extremos, procure uma <b>mudança de sinal</b>.</p>`,
    cam: { target: [SC.conc, 5.0, 0], az: -6, el: 4, dist: 35 }, lit: 'concNow', look: {}, scene: 'conc',
    fig: "Côncava para baixo, depois para cima",
  },
  {
    kicker: '5.7', title: "O teste da segunda derivada", sub: "chapéu ou taça",
    body: `
      <p class="lede">Onde ${I(R`f'(c) = 0`)}, a curvatura decide: se ${I(R`f''(c) < 0`)}, o gráfico é uma tampa (∩) e ${I('f(c)')} é um máximo relativo; se ${I(R`f''(c) > 0`)}, é uma taça (∪) e um mínimo relativo.</p>
      ${D(R`\begin{aligned} f''(1) &= ${M.d2f(1)} < 0 &&\Rightarrow \text{max} \\ f''(3) &= ${M.d2f(3)} > 0 &&\Rightarrow \text{min} \end{aligned}`)}
      <p>então ${I(`f(1) = ${M.f(1)}`)} é um máximo relativo e ${I(`f(3) = ${M.f(3)}`)} um mínimo relativo.</p>
      <p>A parábola vermelha tem a mesma altura, a mesma inclinação e a mesma derivada segunda que este ponto. Ela abre para baixo onde ${I(R`f'' < 0`)}, para cima onde ${I(R`f'' > 0`)}, e fica encostada no topo do pico.</p>
      <p>Se ${I(R`f''(c) = 0`)}, o teste nada diz. Para ${I('g')} na página 5.4, ${I(R`g''(0) = 0`)} e ${I("x = 0")} não era extremo, mas ${I('x^4')} tem ${I(R`y''(0) = 0`)} e um mínimo. Recorra ao teste da derivada primeira.</p>
      <p>Se uma função contínua tem só um ponto crítico em um intervalo e ele é um extremo relativo, também é o extremo absoluto ali. A otimização usa isso.</p>`,
    cam: { target: [SC.sdt, 3.1, 0], az: 6, el: 5, dist: 25 }, lit: 'sdtNow', look: {}, scene: 'sdt',
    fig: "A parábola correspondente",
  },
  {
    kicker: '5.8', title: "Esboçando f, f′ e f″", sub: "uma tabela, três gráficos",
    body: `
      <p class="lede">Cada gráfico é a inclinação do que está acima dele. Junte os sinais em uma tabela e a forma de ${I('f')} aparece.</p>
      <table class="data">
        <tr><th></th><th>${I(R`f'`)}</th><th>${I(R`f''`)}</th><th>${I('f')}</th></tr>
        <tr><td>${I("x < 1")}</td><td>+</td><td>−</td><td>crescente, côncava para baixo</td></tr>
        <tr><td>${I("1 < x < 2")}</td><td>−</td><td>−</td><td>decrescente, côncava para baixo</td></tr>
        <tr><td>${I("2 < x < 3")}</td><td>−</td><td>+</td><td>decrescente, côncava para cima</td></tr>
        <tr><td>${I("x > 3")}</td><td>+</td><td>+</td><td>crescente, côncava para cima</td></tr>
      </table>
      <p>Alinhe as características ao longo da coluna:</p>
      <ul class="rules">
        <li>zero de ${I(R`f'`)} com mudança de sinal ↔ extremo de ${I('f')}</li>
        <li>extremo de ${I(R`f'`)} (zero de ${I(R`f''`)} com mudança de sinal) ↔ ponto de inflexão de ${I('f')}</li>
        <li>${I(R`f'`)} positiva ↔ ${I('f')} crescente; ${I(R`f'`)} crescente ↔ ${I('f')} côncava para cima</li>
      </ul>
      <p>Para esboçar ${I(R`f'`)} a partir de ${I('f')}: marque onde ${I('f')} é horizontal (zeros) e depois onde é mais inclinada (picos e vales de ${I(R`f'`)}).</p>`,
    cam: { target: [SC.stack, 6.9, 0], az: 0, el: 3, dist: 48 }, lit: 'stackD', look: {}, scene: 'stack',
    fig: "f, f′ e f″",
  },
  {
    kicker: '5.9', title: "Lendo f a partir de f′", sub: "quando você só tem a derivada",
    body: `
      <p class="lede">Questões AP muitas vezes dão só o gráfico da derivada. Tudo sobre onde ${I('p')} sobe e se curva pode ser lido nele; só a altura de ${I('p')} precisa de um valor, aqui ${I(`p(0) = ${M.P0}`)}.</p>
      ${D(R`p'(x) = \tfrac14\,x(x - 3)^2`)}
      <ul class="rules">
        <li>${I(R`p' < 0`)} para ${I("x < 0")} e ${I(R`p' > 0`)} depois, exceto ${I(R`p'(3) = 0`)}: ${I('p')} decresce e depois cresce.</li>
        <li>Em ${I("x = 0")}, ${I(R`p'`)} passa de − para +: um mínimo relativo.</li>
        <li>Em ${I("x = 3")}, ${I(R`p'`)} toca o zero sem cruzar: não há extremo.</li>
        <li>${I(R`p'`)} cresce em ${I(R`(-\infty, 1)`)} e ${I(R`(3, \infty)`)}: ${I('p')} é côncava para cima aí e côncava para baixo em ${I('(1, 3)')}.</li>
        <li>${I(R`p'`)} tem um máximo em ${I("x = 1")} e um mínimo em ${I("x = 3")}: ${I('p')} tem pontos de inflexão em ambos.</li>
      </ul>
      <p>Assim, o ponto plano em ${I("x = 3")} não é um pico, mas um ponto de inflexão com tangente horizontal. A tangente vermelha em ${I('p')} sempre tem a inclinação que o ponto vermelho em ${I(R`p'`)} mostra.</p>`,
    cam: { target: [SC.read, 4.8, 0], az: 6, el: 4, dist: 34 }, lit: 'readKey', look: {}, scene: 'read',
    fig: "Dada p′, encontre p",
  },
  {
    kicker: '5.10', title: "Introdução à otimização", sub: "uma grandeza a tornar máxima",
    body: `
      <p class="lede">Um problema de otimização pede o maior ou o menor valor de uma grandeza. Escreva-a como função de uma variável, ache o domínio dessa variável e use o teste dos candidatos.</p>
      <p>Um fazendeiro tem ${M.FENCE} m de cerca para cercar um retângulo à margem de um rio; o lado do rio não precisa de cerca. Chame de ${I('x')} os dois lados que encontram o rio. O lado oposto ao rio fica com o resto, ${I(R`${M.FENCE} - 2x`)}:</p>
      ${D(R`A(x) = x(${M.FENCE} - 2x) = ${M.FENCE}x - 2x^2`)}
      <p>para ${I(R`0 \le x \le ${M.FENCE / 2}`)}. Então</p>
      ${D(R`A'(x) = ${M.FENCE} - 4x = 0 \implies x = ${M.FX}`)}
      <table class="data">
        <tr><th>${I('x')} (m)</th><td>0</td><td>${M.FX}</td><td>${M.FENCE / 2}</td></tr>
        <tr><th>${I('A')} (m²)</th><td>0</td><td>${M.FAREA}</td><td>0</td></tr>
      </table>
      <p>O maior terreno tem ${M.FX} m por ${M.FENCE - 2 * M.FX} m, ${M.FAREA} m². Note que o lado junto ao rio é o dobro dos outros. O terreno e o ponto no gráfico se movem juntos.</p>`,
    cam: { target: [SC.fence, 1.4, 0.4], az: -6, el: 26, dist: 31 }, lit: 'field', look: {}, scene: 'fence',
    fig: `${M.FENCE} m de cerca`,
  },
  {
    kicker: '5.11', title: "Resolvendo problemas de otimização", sub: "a caixa aberta",
    body: `
      <p class="lede">Uma folha quadrada de ${M.SHEET} cm tem um quadrado de lado ${I('x')} cortado de cada canto, e as abas são dobradas para formar uma caixa aberta. Qual ${I('x')} comporta mais?</p>
      <p>A base mede ${I(R`${M.SHEET} - 2x`)} de lado e a altura é ${I('x')}, então</p>
      ${D(R`V(x) = x(${M.SHEET} - 2x)^2, \quad 0 \le x \le ${M.SHEET / 2}`)}
      <p>Pelas regras do produto e da cadeia,</p>
      ${D(R`\begin{aligned} V'(x) &= (${M.SHEET} - 2x)^2 - 4x(${M.SHEET} - 2x) \\ &= (${M.SHEET} - 2x)(${M.SHEET} - 6x) \end{aligned}`)}
      <p>${I(R`V' = 0`)} em ${I(`x = ${M.BX}`)} e ${I(`x = ${M.SHEET / 2}`)}, uma extremidade. Os candidatos:</p>
      <table class="data">
        <tr><th>${I('x')} (cm)</th><td>0</td><td>${M.BX}</td><td>${M.SHEET / 2}</td></tr>
        <tr><th>${I('V')} (cm³)</th><td>0</td><td>${M.BVOL}</td><td>0</td></tr>
      </table>
      <p>A maior caixa: ${M.BX} cm de profundidade com base quadrada de ${M.SHEET - 2 * M.BX} cm de lado, ${M.BVOL} cm³. Para conferir, ${I(R`V' > 0`)} antes de ${I(`x = ${M.BX}`)} e ${I(R`V' < 0`)} depois, então é o único máximo relativo e, portanto, o absoluto.</p>
      <p>Rasa demais e a caixa vira uma bandeja; funda demais e a base desaparece.</p>`,
    cam: { target: [SC.box, 2.6, -0.8], az: -18, el: 20, dist: 31 }, lit: 'box', look: {}, scene: 'box',
    fig: "A maior caixa aberta",
  },
  {
    kicker: '5.12', title: "Relações implícitas", sub: "tangentes e extremos sem y = f(x)",
    body: `
      <p class="lede">Uma curva como ${I(R`x^2 - xy + y^2 = ${M.K}`)} não é o gráfico de uma função, mas a derivação implícita ainda dá sua inclinação, e a inclinação ainda encontra seus pontos de tangente horizontal e vertical.</p>
      ${D(R`2x - y - xy' + 2yy' = 0`)}
      ${D(R`\frac{dy}{dx} = \frac{y - 2x}{2y - x}`)}
      <p><b>Tangentes horizontais</b>: o numerador é 0, então ${I("y = 2x")}. Substituindo, ${I(R`x^2 - 2x^2 + 4x^2 = 3`)}, então ${I(R`x = \pm 1`)}: (1, 2) e (−1, −2).</p>
      <p><b>Tangentes verticais</b>: o denominador é 0 (e o numerador não), então ${I("x = 2y")}: ${I(R`y = \pm1`)}, em (2, 1) e (−2, −1).</p>
      <p>O ponto (1, 2) é o mais alto? Derive ${I(R`\frac{dy}{dx}`)} de novo pela regra do quociente. Em (1, 2), ${I(R`y'`)} e ${I("y - 2x")} são 0, então sobra um termo:</p>
      ${D(R`\frac{d^2y}{dx^2} = \frac{(y' - 2)(2y - x)}{(2y - x)^2}`)}
      ${D(R`= \frac{(0 - 2)(4 - 1)}{(4 - 1)^2} = ${M.d2yTop < 0 ? '-' : ''}\tfrac{${Math.round(Math.abs(M.d2yTop) * 3)}}{3}`)}
      <p>Uma tampa (∩): ${I('y')} tem um máximo relativo de 2 ali, pelo teste da derivada segunda, em uma curva.</p>`,
    cam: { target: [SC.impl, 0, 0], az: -6, el: 5, dist: 27 }, lit: 'implNow', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3",
  },
];

const at = (fn, x) => `${f2(fn(x))}`;
const now = (name, x, fn, dfn) => [[name, f2(x)], ['height', at(fn, x)], ['slope', at(dfn, x)]];
export const PLATES = {
  stackF: { text: `A função f(x) = x³ − 6x² + 9x + 1. Ela sobe até um máximo relativo (${M.MAX[0]}, ${M.MAX[1]}), desce até um mínimo relativo (${M.MIN[0]}, ${M.MIN[1]}) e muda de concavidade em (${M.INFL[0]}, ${M.INFL[1]}).`, facts: s => now('x', M.stackX(s.c), M.f, M.df) },
  stackD: { text: "f′ é a inclinação de f. Ela é zero onde f é horizontal (x = 1, 3), positiva onde f sobe e negativa onde f desce. Seu ponto mais baixo, em x = 2, é onde f desce mais rápido: o ponto de inflexão.", facts: s => [['x', f2(M.stackX(s.c))], ['f′(x)', at(M.df, M.stackX(s.c))], ["logo f é", M.df(M.stackX(s.c)) > 0 ? 'increasing' : 'decreasing']] },
  stackDD: { text: "f″ é a inclinação de f′. É negativa à esquerda de 2, onde f é côncava para baixo; é positiva à direita, onde f é côncava para cima.", facts: s => [['x', f2(M.stackX(s.c))], ['f″(x)', at(M.d2f, M.stackX(s.c))], ["logo f é", M.d2f(M.stackX(s.c)) > 0 ? "côncava para cima" : "côncava para baixo"]] },
  stackNow: { text: "O mesmo x nos três gráficos. A tangente vermelha em f tem inclinação igual à altura do ponto em f′; a tangente azul em f′ tem inclinação igual à altura do ponto em f″.", facts: s => { const x = M.stackX(s.c); return [['x', f2(x)], ['f(x)', at(M.f, x)], ['f′(x)', at(M.df, x)], ['f″(x)', at(M.d2f, x)]]; } },
  mvtF: { text: "f é um polinômio, então é contínua em [0, 4] e derivável em (0, 4): o Teorema do Valor Médio se aplica.", facts: () => [['f(0)', `${M.f(0)}`], ['f(4)', `${M.f(4)}`]] },
  secant: { text: `A secante une as extremidades do intervalo. Sua inclinação é a taxa de variação média, (${M.f(M.MB)} − ${M.f(M.MA)})/(${M.MB} − ${M.MA}) = ${M.MS}.`, facts: () => [["taxa média", `${M.MS}`]] },
  mvtC: { text: "Nesses dois pontos a taxa instantânea é igual à taxa média: f′(c) = 1. O teorema garante pelo menos um; esta f tem dois.", facts: () => M.MC.map((c, i) => [`c${i + 1}`, `${f2(c, 3)}: f′ = ${f2(M.df(c), 3)}`]) },
  rolle: { text: "Teorema de Rolle: f(0) = f(3) = 1, então em algum ponto de (0, 3) a tangente é horizontal. É em x = 1, o pico.", facts: () => [['f(0) = f(3)', `${M.f(0)}`], ['f′(1)', `${M.df(1)}`]] },
  mvtTan: { text: "A tangente desliza pelo intervalo. Sua inclinação sobe e desce; duas vezes ela passa pela inclinação da secante, e aí fica paralela à reta azul.", facts: s => { const x = M.mvtX(s.c); return [['x', f2(x)], ['f′(x)', f2(M.df(x))], ["inclinação da secante", `${M.MS}`]]; } },
  interval: { text: `No intervalo fechado [${M.EA}, ${M.EB}], f é contínua, então o Teorema do Valor Extremo garante um máximo e um mínimo absolutos. Eles estão entre as extremidades e os pontos críticos.`, facts: () => M.ECAND.map(([x, y]) => [`f(${x})`, g(y)]) },
  outside: { text: "Fora do intervalo, f continua: sobe sem limite à direita e desce sem limite à esquerda, então em todos os reais não tem máximo nem mínimo absoluto.", facts: () => [['f(−0.5)', g(M.f(-0.5))], ['f(4.5)', g(M.f(4.5))]] },
  crit: { text: "Pontos críticos: onde f′ = 0 (ou f′ não existe) dentro do domínio. Aqui f′ = 3(x − 1)(x − 3), que é zero em 1 e 3. Ambos são extremos relativos; neste intervalo também são os absolutos.", facts: () => [['f′(1)', `${M.df(1)}`], ['f(1)', `${M.f(1)}`], ['f′(3)', `${M.df(3)}`], ['f(3)', `${M.f(3)}`]] },
  level: { text: "Uma reta horizontal desce pelo intervalo. A primeira altura em que ela toca o gráfico é o máximo absoluto; a última é o mínimo absoluto.", facts: s => { const y = M.evtY(s.c); return [["reta em y", f2(y)], ["encontra o gráfico", y <= M.f(M.C1) && y >= M.f(M.C2) ? 'yes' : 'no']]; } },
  incr: { text: "Onde f′ > 0 (região azul acima do eixo), f é crescente (curva azul).", facts: () => [['f′(0)', `${M.df(0)}`], ['f′(4)', `${M.df(4)}`]] },
  decr: { text: "Onde f′ < 0 (região vermelha abaixo do eixo), f é decrescente (curva vermelha).", facts: () => [['f′(2)', `${M.df(2)}`]] },
  incD: { text: "f′(x) = 3(x − 1)(x − 3) é zero em 1 e 3, e só pode mudar de sinal ali. Um valor de teste por intervalo define o sinal.", facts: s => [['x', f2(M.incX(s.c))], ['f′(x)', at(M.df, M.incX(s.c))]] },
  incNow: { text: "A tangente a f e o ponto em f′ têm o mesmo x. Tangente subindo, ponto acima do eixo; tangente descendo, ponto abaixo.", facts: s => { const x = M.incX(s.c), d = M.df(x); return [['x', f2(x)], ['f′(x)', f2(d)], ["f é", d > 0 ? 'increasing' : 'decreasing']]; } },
  fdtG: { text: "g(x) = (x⁴ − 4x³)/9. Vermelha enquanto desce, azul quando sobe. Tem dois pontos de tangente horizontal, mas só um extremo.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  fdtD: { text: "g′(x) = 4x²(x − 3)/9. O fator x² nunca muda de sinal, então g′ toca zero em 0 e continua negativa; o fator (x − 3) troca o sinal em 3.", facts: s => [['x', f2(M.fdtX(s.c))], ['g′(x)', at(M.dg, M.fdtX(s.c))]] },
  shelf: { text: "Em x = 0 a tangente é horizontal, mas g′ é negativa dos dois lados: g continua descendo por um degrau plano. Um ponto crítico, não um extremo.", facts: () => [['g′(−1)', g(M.dg(-1))], ['g′(0)', '0'], ['g′(1)', g(M.dg(1))]] },
  fdtMin: { text: "Em x = 3, g′ passa de negativa a positiva: g deixa de descer e passa a subir. Um mínimo relativo, g(3) = −3.", facts: () => [['g′(2)', g(M.dg(2))], ['g′(3)', '0'], ['g′(4)', g(M.dg(4))], ['g(3)', g(M.g(3))]] },
  fdtNow: { text: "A tangente a g e o ponto em g′ têm o mesmo x.", facts: s => now('x', M.fdtX(s.c), M.g, M.dg) },
  candH: { text: "h(x) = x − 2 sen x em [0, π]: desce um pouco, depois sobe. Contínua em um intervalo fechado, então seus extremos absolutos existem.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  candidates: { text: "Os três candidatos: as extremidades 0 e π, e o ponto crítico π/3, onde h′ = 0. Compare as alturas; a maior e a menor vencem.", facts: () => [['h(0)', f2(M.h(0), 3)], ['h(π/3)', f2(hmin, 3)], ['h(π)', f2(M.h(Math.PI), 3)]] },
  candNow: { text: "A tangente é horizontal só em π/3. Na extremidade direita ela ainda sobe com força, e mesmo assim é ali que está o máximo.", facts: s => now('x', M.candX(s.c), M.h, M.dh) },
  concF: { text: "Vermelho onde f é côncava para baixo (f″ < 0), azul onde é côncava para cima (f″ > 0).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ['concave', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  inflect: { text: `Em (${M.INFL[0]}, ${M.INFL[1]}) f″ muda de sinal, então a concavidade se inverte. É também onde f′ é mínima: f cai mais rápido aqui.`, facts: () => [['f″(2)', `${M.d2f(2)}`], ['f′(2)', `${M.df(2)}`]] },
  concD: { text: "f″(x) = 6x − 12: negativa à esquerda de 2, positiva à direita.", facts: s => [['x', f2(M.concX(s.c))], ['f″(x)', at(M.d2f, M.concX(s.c))]] },
  concNow: { text: "A faixa sombreada fica entre a curva e sua tangente. Côncava para cima, a curva está acima da tangente (azul); côncava para baixo, abaixo dela (vermelho).", facts: s => { const x = M.concX(s.c); return [['x', f2(x)], ['f″(x)', at(M.d2f, x)], ["a curva está", M.d2f(x) > 0 ? "acima de sua tangente" : "abaixo de sua tangente"]]; } },
  sdtF: { text: "f tem pontos críticos em 1 e 3, onde f′ = 0. O teste da segunda derivada decide cada um só pela curvatura.", facts: () => [['f″(1)', `${M.d2f(1)}`], ['f″(3)', `${M.d2f(3)}`]] },
  sdtCrit: { text: "Em x = 1, f″ < 0: um arco para baixo, então um máximo relativo. Em x = 3, f″ > 0: uma taça, um mínimo relativo.", facts: () => [['f(1)', `${M.f(1)} (max)`], ['f(3)', `${M.f(3)} (min)`]] },
  sdtNow: { text: "A parábola vermelha tem a mesma altura, inclinação e segunda derivada que f no ponto: q(x) = f(a) + f′(a)(x − a) + ½f″(a)(x − a)². Sua abertura é dada pelo sinal de f″.", facts: s => { const x = M.sdtX(s.c); return [['a', f2(x)], ['f′(a)', at(M.df, x)], ['f″(a)', at(M.d2f, x)], ['opens', M.d2f(x) > 0 ? 'up' : 'down']]; } },
  readD: { text: "O gráfico de p′(x) = x(x − 3)²/4. Abaixo do eixo p desce; acima dele p sobe. Onde p′ sobe, p é côncava para cima; onde p′ desce, côncava para baixo.", facts: s => [['x', f2(M.readX(s.c))], ['p′(x)', at(M.dp, M.readX(s.c))]] },
  readF: { text: "p é desenhada da esquerda para a direita, sempre seguindo a inclinação dada por p′ e partindo de p(0) = 1. Cada virada e curvatura vem de p′.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  readKey: { text: "x = 0: p′ passa de − para +, um mínimo relativo de p. x = 1: p′ tem um pico, então p passa de côncava para cima a côncava para baixo. x = 3: p′ desce até zero e volta a subir, então p tem um ponto de inflexão horizontal, não um extremo.", facts: () => [['p′(0)', '0'], ['p′(1)', f2(M.dp(1))], ['p′(3)', '0'], ["p″(1), p″(3)", '0, 0']] },
  readNow: { text: "O ponto em p′ e a tangente a p têm o mesmo x: a altura de um é a inclinação da outra.", facts: s => now('x', M.readX(s.c), M.p, M.dp) },
  river: { text: "O rio limita um lado, então só três lados precisam de cerca.", facts: () => [['fence', `${M.FENCE} m`]] },
  field: { text: `Dois lados de x e um de ${M.FENCE} − 2x. A área x(${M.FENCE} − 2x) é zero nos dois extremos de x e maior no meio.`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ["outro lado", `${f2(M.FENCE - 2 * x, 1)} m`], ['area', `${f2(M.area(x), 0)} m²`]]; } },
  fence: { text: `Seja qual for a divisão dos ${M.FENCE} m, 2x + (${M.FENCE} − 2x) = ${M.FENCE}. Essa restrição transforma duas incógnitas em uma.`, facts: s => { const x = M.fenceX(s.c); return [['sides', `2 × ${f2(x, 1)} m`], ['front', `${f2(M.FENCE - 2 * x, 1)} m`]]; } },
  areaGraph: { text: `A(x) = ${M.FENCE}x − 2x² é uma parábola voltada para baixo. Sua tangente é horizontal em x = ${M.FX}, o topo: ${M.FAREA} m².`, facts: s => { const x = M.fenceX(s.c); return [['x', `${f2(x, 1)} m`], ['A(x)', `${f2(M.area(x), 0)} m²`], ["A′(x)", `${f2(M.darea(x), 1)} m²/m`]]; } },
  sheet: { text: `A folha de ${M.SHEET} cm com um quadrado vermelho de lado x cortado de cada canto. O que sobra se dobra: x vira a altura e ${M.SHEET} − 2x, a base.`, facts: s => [['x', `${f2(M.boxX(s.c), 2)} cm`]] },
  box: { text: "A caixa: base (30 − 2x) por (30 − 2x), altura x. Uma caixa rasa tem base grande e pouca altura; uma funda, o contrário.", facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['base', `${f2(M.SHEET - 2 * x)} cm`], ['volume', `${f2(M.vol(x), 0)} cm³`]]; } },
  volGraph: { text: `V(x) = x(30 − 2x)². Sua tangente é horizontal em x = ${M.BX} (o máximo, ${M.BVOL} cm³) e de novo em x = 15, onde a caixa não tem base.`, facts: s => { const x = M.boxX(s.c); return [['x', `${f2(x)} cm`], ['V(x)', `${f2(M.vol(x), 0)} cm³`], ['V′(x)', `${f2(M.dvol(x), 1)} cm³/cm`]]; } },
  implC: { text: "x² − xy + y² = 3, uma elipse inclinada. Nenhuma função y = f(x) a desenha, mas a derivação implícita dá sua inclinação em cada ponto.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)); return [['point', `(${f2(x)}, ${f2(y)})`], ["x² − xy + y²", f2(M.F(x, y))]]; } },
  implH: { text: "Tangentes horizontais onde dy/dx = 0: y − 2x = 0. A reta y = 2x encontra a curva em (1, 2), o ponto mais alto, e em (−1, −2), o mais baixo.", facts: () => [["em (1, 2)", "dy/dx = 0"], ['d²y/dx²', "−2/3: um máximo"]] },
  implV: { text: "Tangentes verticais onde o denominador 2y − x = 0 (e o numerador não): a reta x = 2y encontra a curva em (2, 1) e (−2, −1), os pontos mais à direita e mais à esquerda.", facts: () => [["em (2, 1)", "dy/dx indefinida"], ["numerador y − 2x", `${M.VR[1] - 2 * M.VR[0]}`]] },
  implNow: { text: "Um ponto percorre a curva com sua tangente. A inclinação (y − 2x)/(2y − x) é 0 no topo e na base, e tende ao infinito nas laterais.", facts: s => { const [x, y] = M.ICURVE(M.implTh(s.c)), d = 2 * y - x; return [['point', `(${f2(x)}, ${f2(y)})`], ['dy/dx', Math.abs(d) < 0.02 ? 'vertical' : f2(M.slope(x, y))]]; } },
};
