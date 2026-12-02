// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Termodinâmica e eletroquímica", sub: "em que sentido uma reação ocorre e o trabalho que ela pode realizar",
    body: `
      <p class="lede">Algumas reações ocorrem sozinhas e outras não. Duas grandezas decidem: a energia que a reação libera como calor e o quanto ela espalha matéria e energia.</p>
      <p>Na figura, o zinco cede elétrons aos íons cobre. Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu ocorre sozinha, então pode ser dividida em duas: o zinco perde elétrons em um béquer, os íons cobre os ganham no outro, e os elétrons (vermelhos) são obrigados a passar por um fio no caminho. Ali eles podem realizar trabalho: acender uma lâmpada, fazer um celular funcionar. O voltímetro mostra o impulso, ${f(M.E_ZNCU)} V.</p>
      <p>Este capítulo mede a dispersão, a <b>entropia</b>; combina-a com a entalpia na <b>energia livre de Gibbs</b>, que diz se um processo é favorecido; relaciona a energia livre com a constante de equilíbrio e depois com a tensão de uma pilha, em condições padrão e fora delas. Termina com o inverso: forçar uma corrente para provocar uma reação que não ocorreria sozinha.</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "Uma pilha galvânica de zinco e cobre",
  },
  {
    kicker: '9.1', title: "Entropia", sub: "a dispersão de matéria e energia",
    body: `
      <p class="lede">A <b>entropia</b>, <i>S</i>, mede o quanto a matéria e a energia de um sistema estão dispersas: de quantas maneiras, chamadas <b>microestados</b>, suas partículas e sua energia podem se arranjar com a mesma energia total.</p>
      <p>Deixe as ${M.NGAS} partículas de gás do canto inferior esquerdo ocuparem o dobro do volume. Cada partícula passa a ter o dobro de lugares para estar, então há 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} vezes mais arranjos. A chance de encontrar todas as ${M.NGAS} de volta na metade esquerda num dado momento é de 1 em ${M.WAYS.toLocaleString('en-US')}. Os gases se espalham porque os arranjos dispersos superam em muito os concentrados.</p>
      <p>A entropia aumenta quando</p>
      <table class="data">
        <tr><th>mudança</th><th>por quê</th></tr>
        <tr><td>sólido → líquido → gás</td><td>as partículas ganham liberdade de movimento: <i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>um gás se expande</td><td>mais volume para se espalhar</td></tr>
        <tr><td>a temperatura sobe</td><td>as partículas têm uma distribuição mais ampla de energias cinéticas</td></tr>
        <tr><td>uma reação produz mais mols de gás</td><td>as partículas de gás são, de longe, as mais dispersas</td></tr>
      </table>
      <p>Assim, CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) tem Δ<i>S</i> &gt; 0 (um gás a partir de um sólido), e N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) tem Δ<i>S</i> &lt; 0 (4 mol de gás viram 2).</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "Mais espaço, mais arranjos",
  },
  {
    kicker: '9.2', title: "Entropia absoluta e variação de entropia", sub: "ΔS° = ΣS°(produtos) − ΣS°(reagentes)",
    body: `
      <p class="lede">Um cristal perfeito a 0 K tem um único arranjo e entropia zero. Toda substância acima de 0 K tem uma <b>entropia molar padrão</b> positiva, <i>S</i>°, em J/(mol·K).</p>
      <p>O ponto vermelho acompanha a água enquanto ela se aquece. <i>S</i>° sobe de forma contínua dentro de cada fase e dá um salto a cada mudança de fase: de Δ<i>S</i><sub>fus</sub> = Δ<i>H</i><sub>fus</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K) na fusão, e de ${M.dSvap.toFixed(1)} J/(mol·K) na ebulição. A ebulição espalha as partículas muito mais que a fusão.</p>
      <p>Ao contrário de Δ<i>H</i><sub>f</sub>°, a <i>S</i>° de um elemento não é zero. Com a tabela, a variação de entropia de uma reação é produtos menos reagentes, cada um multiplicado pelo seu coeficiente:</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>Negativa, como previsto em 9.1: quatro mols de gás viram dois.</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "A entropia da água, de 0 a 600 K",
  },
  {
    kicker: '9.3', title: "Energia livre de Gibbs", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">Um processo é <b>termodinamicamente favorecido</b> quando Δ<i>G</i>° &lt; 0, em que a variação da <b>energia livre de Gibbs</b> combina os dois fatores:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>Liberar calor (Δ<i>H</i>° &lt; 0) e se espalhar (Δ<i>S</i>° &gt; 0) tornam Δ<i>G</i>° negativo. A temperatura define quanto o termo da entropia pesa:</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>favorecido</th></tr>
        <tr><td>−</td><td>+</td><td>em qualquer <i>T</i></td></tr>
        <tr><td>+</td><td>−</td><td>em nenhuma <i>T</i></td></tr>
        <tr><td>−</td><td>−</td><td>em <i>T</i> baixa</td></tr>
        <tr><td>+</td><td>+</td><td>em <i>T</i> alta</td></tr>
      </table>
      <p><b>Exemplo.</b> O calcário, CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g), tem Δ<i>H</i>° = ${sg(M.DH)} kJ e Δ<i>S</i>° = ${sg(M.DS)} J/K. Primeiro converta J em kJ. A 298 K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>Positivo: não é favorecido a 298 K.</p>
      <p>Ele passa a ser favorecido acima da temperatura em que Δ<i>G</i>° = 0, <i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K, supondo que Δ<i>H</i>° e Δ<i>S</i>° mudem pouco com <i>T</i>. Por isso os fornos de cal trabalham em alta temperatura. Δ<i>G</i>° também pode vir de tabelas: Δ<i>G</i>°<sub>rea</sub> = ΣΔ<i>G</i><sub>f</sub>°(produtos) − ΣΔ<i>G</i><sub>f</sub>°(reagentes).</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "ΔG° em função da temperatura",
  },
  {
    kicker: '9.4', title: "Controle termodinâmico e cinético", sub: "favorecida não é o mesmo que rápida",
    body: `
      <p class="lede">Δ<i>G</i>° diz se um processo pode ocorrer, não com que rapidez. Um processo favorecido que não acontece a uma taxa mensurável está sob <b>controle cinético</b>: sua energia de ativação é alta demais.</p>
      <p>Na figura, os produtos ficam abaixo dos reagentes, então Δ<i>G</i>° &lt; 0. Mas os reagentes vermelhos oscilam no seu poço e nunca chegam ao topo da barreira: nesta temperatura quase nenhuma colisão tem energia <i>E</i><sub>a</sub>. No caminho catalisado (azul), a barreira é menor e a reação acontece. O catalisador muda apenas a velocidade; Δ<i>G</i>° e <i>K</i> são iguais nos dois caminhos.</p>
      <p><b>Exemplos.</b> A transformação de diamante em grafite tem Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol, mas os diamantes duram. Uma mistura de metano e oxigênio é estável por anos, embora a combustão seja muito favorecida, até que uma faísca forneça a energia de ativação.</p>
      <p>O inverso não vale: um processo com Δ<i>G</i>° &gt; 0 não passa a ocorrer por causa de um catalisador. Ele precisa de energia externa (9.7).</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "Favorecida, mas travada",
  },
  {
    kicker: '9.5', title: "Energia livre e equilíbrio", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">Uma mistura reacional desce em <i>G</i> até chegar ao mínimo: a mistura em equilíbrio. Δ<i>G</i>° decide onde fica esse mínimo.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>no equilíbrio</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>principalmente produtos</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>quantidades comparáveis</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>principalmente reagentes</td></tr>
      </table>
      <p>Na figura, conforme Δ<i>G</i>° de A ⇌ B varia, o mínimo (preto) desliza entre só A e só B. A 298 K, <i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol, então <i>K</i> muda dez vezes a cada ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol de Δ<i>G</i>°. Um Δ<i>G</i>° de poucos kJ dá um <i>K</i> próximo de 1; dezenas de kJ dão um <i>K</i> muito distante de 1.</p>
      <p><b>Exemplo.</b> N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g), Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol. Com <i>R</i> em J, Δ<i>G</i>° deve estar em J:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° fixa <i>K</i>; Δ<i>G</i> (sem o símbolo de grau) depende de onde a mistura está agora. Se <i>Q</i> &lt; <i>K</i>, Δ<i>G</i> &lt; 0 e a reação direta ocorre; no equilíbrio, <i>Q</i> = <i>K</i> e Δ<i>G</i> = 0.</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "O mínimo de G é o equilíbrio",
  },
  {
    kicker: '9.6', title: "Energia livre de dissolução", sub: "por que alguns sais se dissolvem e outros não",
    body: `
      <p class="lede">Dissolver é um processo como qualquer outro: é favorecido quando Δ<i>G</i>° &lt; 0, e tanto a entalpia quanto a entropia influenciam.</p>
      <p><b>Entalpia.</b> Separar os íons da rede cristalina e afastar as moléculas de água exige energia. As moléculas de água se reunindo em torno de cada íon (atrações íon–dipolo) liberam energia. As duas têm tamanho parecido, então o Δ<i>H</i>° de dissolução pode ser pequeno, de qualquer sinal, e difícil de prever.</p>
      <p><b>Entropia.</b> Íons que saem de um cristal ordenado para toda a solução aumentam a entropia. Mas cada íon mantém uma camada de moléculas de água no lugar, o que a diminui, mais para íons pequenos e muito carregados. O Δ<i>S</i>° líquido também pode ter qualquer sinal.</p>
      <p><b>Exemplo.</b> NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Dissolver sal é levemente endotérmico; o ganho de entropia o torna favorecido. Na figura, a solução está saturada: os íons saem da rede e voltam à mesma taxa.</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "Sal se dissolvendo em água",
  },
  {
    kicker: '9.7', title: "Reações acopladas", sub: "uma reação favorecida pode impulsionar uma desfavorecida",
    body: `
      <p class="lede">Uma reação com Δ<i>G</i>° &gt; 0 pode ocorrer se for acoplada a outra com Δ<i>G</i>° negativo e maior em módulo, por meio de um intermediário em comum. As energias livres de reações que se somam, se somam.</p>
      <p>O cobre pode ser extraído do Cu<sub>2</sub>S, mas não apenas aquecendo-o:</p>
      <table class="data">
        <tr><th>reação</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>O enxofre, produzido na primeira etapa e usado na segunda, é o intermediário comum; ele se cancela quando as reações são somadas. A reação global é favorecida. Como <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>, somar valores de Δ<i>G</i>° multiplica os valores de <i>K</i>.</p>
      <p>As células vivas acoplam do mesmo modo: a produção de glutamina a partir de glutamato (Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol) é associada à hidrólise do ATP (${sg(M.ATP.atp)}), resultando em ${sg(M.ATP.glu + M.ATP.atp)} no total. Uma fonte externa de energia também pode impulsionar um processo desfavorecido: a luz na fotossíntese, a corrente elétrica na eletrólise (9.11).</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "Subida paga pela descida",
  },
  {
    kicker: '9.8', title: "Pilhas galvânicas e eletrolíticas", sub: "reações redox divididas em duas",
    body: `
      <p class="lede">Em uma célula eletroquímica, a oxidação e a redução acontecem em eletrodos separados, e os elétrons passam de um para o outro por um fio.</p>
      <p>A <b>oxidação</b> (perda de elétrons) ocorre no <b>ânodo</b>; a <b>redução</b> (ganho), no <b>cátodo</b>. No fio externo, os elétrons sempre fluem do ânodo para o cátodo.</p>
      <p>Nesta célula <b>galvânica</b> (voltaica), a reação é favorecida, então ocorre sozinha e realiza trabalho elétrico:</p>
      <table class="data">
        <tr><td>ânodo (zinco)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>o eletrodo perde massa</td></tr>
        <tr><td>cátodo (cobre)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>o cobre se deposita; o azul desbota</td></tr>
      </table>
      <p>Sem a <b>ponte salina</b>, a carga se acumularia (íons positivos no béquer do ânodo, poucos no béquer do cátodo) e a corrente pararia de imediato. Os íons da ponte se movem para equilibrá-la: ânions (NO<sub>3</sub><sup>−</sup>) em direção ao ânodo, cátions (K<sup>+</sup>) em direção ao cátodo.</p>
      <p>Em uma célula <b>eletrolítica</b>, uma fonte externa força uma reação desfavorecida (9.11). Os nomes mantêm o significado, oxidação no ânodo, mas os sinais se invertem: na célula galvânica, o ânodo é o eletrodo negativo; na eletrolítica, ele é ligado ao terminal positivo.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "Oxidação aqui, redução ali",
  },
  {
    kicker: '9.9', title: "Potencial da pilha e energia livre", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">O potencial padrão de uma célula é a força com que a semirreação do cátodo atrai elétrons, menos a força com que a do ânodo os atrai:</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>Ambos são tirados de uma tabela de potenciais padrão de <b>redução</b>. O degrau mais alto é reduzido; o mais baixo é o ânodo, e sua semirreação ocorre no sentido inverso. Um potencial não é multiplicado quando a semirreação é: ele é uma propriedade da substância, não da quantidade dela.</p>
      <p>Um <i>E</i>°<sub>célula</sub> positivo significa uma reação favorecida, uma célula galvânica:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>sendo <i>n</i> o número de mols de elétrons transferidos e <i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>, a carga de um mol de elétrons.</p>
      <p><b>Exemplo.</b> Zn | Cu: <i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V, <i>n</i> = 2.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>célula</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>galvânica</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>precisa de uma fonte: eletrolítica</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "Potenciais padrão de redução",
  },
  {
    kicker: '9.10', title: "Potencial da célula em condições não padrão", sub: "uma bateria descarrega",
    body: `
      <p class="lede">O <i>E</i>° é o potencial a 1 M e 1 atm. Fora dessas condições, o potencial da pilha depende do quociente de reação, pela <b>equação de Nernst</b>:</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>Para Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu, <i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]. Raciocine com Le Chatelier: mais reagente (<i>Q</i> &lt; 1) empurra com mais força, <i>E</i> &gt; <i>E</i>°; mais produto (<i>Q</i> &gt; 1), <i>E</i> &lt; <i>E</i>°.</p>
      <p><b>Exemplo.</b> [Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M, [Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M, logo <i>Q</i> = ${M.NEX.zn / M.NEX.cu}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>Conforme a pilha funciona, o Zn<sup>2+</sup> se acumula e o Cu<sup>2+</sup> se esgota, então <i>Q</i> aumenta e <i>E</i> diminui. O ponto vermelho acompanha uma pilha que começa com [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M. Quando <i>Q</i> chega a <i>K</i>, <i>E</i> = 0 e Δ<i>G</i> = 0: a pilha está em equilíbrio, uma bateria descarregada.</p>
      <p>Uma <b>pilha de concentração</b> tem a mesma semirreação nos dois lados, então <i>E</i>° = 0, mas ela gera tensão quando as concentrações são diferentes. O lado diluído é o ânodo: a oxidação ali deixa seus íons mais concentrados, e a pilha funciona até as duas concentrações se igualarem.</p>`,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "E diminui à medida que Q sobe até K",
  },
  {
    kicker: '9.11', title: "Eletrólise e lei de Faraday", sub: "contando elétrons com um amperímetro e um relógio",
    body: `
      <p class="lede">Na <b>eletrólise</b>, uma fonte externa empurra elétrons por uma célula no sentido contrário ao da reação, forçando uma reação com Δ<i>G</i>° &gt; 0. Ela precisa fornecer pelo menos o valor de <i>E</i>°<sub>pilha</sub>, na prática mais.</p>
      <p>Na figura, a bateria puxa elétrons do eletrodo da esquerda, o ânodo, onde o cobre é oxidado a Cu<sup>2+</sup>, e os empurra para o eletrodo da direita, o cátodo, onde o Cu<sup>2+</sup> é reduzido e se deposita. É assim que o cobre é refinado e que objetos são galvanizados.</p>
      <p>A carga é a corrente vezes o tempo, <i>q</i> = <i>It</i>, e cada mol de elétrons carrega <i>F</i> coulombs. Depois, os coeficientes da semirreação convertem mols de elétrons em mols de produto.</p>
      <p><b>Exemplo.</b> ${M.CU.I.toFixed(2)} A durante ${M.CU.min.toFixed(1)} min através de Cu<sup>2+</sup>(aq). Tempo em segundos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>Dois elétrons por Cu<sup>2+</sup>; um por Ag<sup>+</sup>. A mesma corrente deposita o dobro de mols de prata em relação ao cobre.</p>`,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "Uma célula eletrolítica",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "O ânodo de zinco. Cada átomo de zinco cede dois elétrons e sai como íon Zn²⁺, então o eletrodo perde massa aos poucos e [Zn²⁺] aumenta.", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E° (como redução)", `${f(M.half('Zn').E)} V`], ['sign', "eletrodo negativo"]] },
  cathode: { text: "O cátodo de cobre. Os íons Cu²⁺ da solução recebem dois elétrons cada um e se depositam como cobre metálico: o eletrodo ganha massa e a solução azul clareia.", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "eletrodo positivo"]] },
  electrons: { text: "Os elétrons saem do zinco, onde são liberados, e percorrem o fio e o medidor até o cobre, onde são captados. Quem carrega a carga pelas soluções são os íons, não os elétrons.", facts: () => [['direction', "ânodo → cátodo"], ["por átomo de Zn", "2 e⁻"]] },
  meter: { text: "O voltímetro indica o potencial da pilha. Com soluções de 1 M a 25 °C, indica o potencial padrão.", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "Um tubo com solução de KNO₃. Seus íons mantêm os dois béqueres neutros: o NO₃⁻ vai em direção ao ânodo, onde o Zn²⁺ está sendo formado; o K⁺ vai em direção ao cátodo, onde o Cu²⁺ está sendo consumido.", facts: () => [["ânions →", 'anode'], ["cátions →", 'cathode']] },
  solid: { text: "Em um sólido, cada partícula vibra em torno de uma posição fixa na rede: poucos arranjos, entropia baixa.", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "As partículas de um líquido estão tão próximas quanto as de um sólido, mas deslizam umas sobre as outras, então há muito mais arranjos.", facts: () => [['entropy', "maior que a do sólido"]] },
  gashalf: { text: `${M.NGAS} partículas de gás confinadas na metade da caixa por uma parede.`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `As mesmas ${M.NGAS} partículas em um volume duas vezes maior. Cada uma tem o dobro de espaço, então há 2${sup(M.NGAS)} vezes mais arranjos: a entropia é maior.`, facts: () => [['volume', '2V'], ["arranjos ×", M.WAYS.toLocaleString('en-US')], ["todas à esquerda", `1 em ${M.WAYS.toLocaleString('en-US')}`]] },
  scurve: { text: "A entropia molar padrão da água a partir de 0 K. Ela aumenta dentro de cada fase e dá um salto a 273 K e a 373 K. (O trecho do gelo está desenhado como uma reta; a curva real começa mais achatada.)", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "Entropia padrão total de cada lado de N₂ + 3H₂ → 2NH₃, incluindo os coeficientes. Os produtos têm menos: ΔS° é negativo.", facts: () => [["ΣS° reagentes", `${M.SR.toFixed(1)} J/K`], ["ΣS° produtos", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "ΔG° = ΔH° − TΔS° para a decomposição do calcário. Endotérmica, mas impulsionada pela entropia: favorecida somente acima da temperatura de cruzamento.", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "Os outros três casos de sinais, indicados por (ΔH°, ΔS°). (−, +) é favorecido em qualquer T; (+, −) em nenhuma; (−, −) somente abaixo do seu cruzamento.", facts: () => [["inclinação de cada reta", '−ΔS°'], ["valor em T = 0", 'ΔH°']] },
  uncat: { text: "O caminho próprio da reação. Os produtos têm energia livre menor, mas a barreira é alta: os reagentes oscilam em seu poço e quase nunca a ultrapassam. A reação está sob controle cinético.", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "imensuravelmente lenta"]] },
  cat: { text: "O caminho com um catalisador: uma barreira menor, então as partículas a ultrapassam com frequência. O início e o fim são os mesmos, então ΔG° e K não mudam.", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "A energia livre de uma mistura de A e B, de só A (esquerda) a só B (direita). A mistura reduz G, então a curva tem um mínimo entre as extremidades: a mistura em equilíbrio.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["fração de B no equilíbrio", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "ΔG° em função de log K a 298 K: uma reta que passa por K = 1, ΔG° = 0. ΔG° negativo, K maior que 1.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "Na⁺ e Cl⁻ em uma rede, cada um cercado por seis do outro tipo. Retirar íons da rede custa energia.", facts: () => [['lattice', "endotérmico para romper"]] },
  hydrated: { text: "Um íon que saiu da rede, envolvido por uma camada de água: as pontas de O ficam voltadas para o Na⁺, as pontas de H para o Cl⁻. Formar a camada libera energia, mas ordena a água.", facts: () => [["ΔH°diss (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["TΔS° a 298 K", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "Moléculas de água, polares: um O parcialmente negativo e dois H parcialmente positivos.", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S. Subida em energia livre: não é favorecida sozinha.", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂. Descida íngreme. Ela consome o enxofre que a primeira etapa produz, o que liga as duas.", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "A soma das duas etapas. O S intermediário se cancela; ΔG° é a soma dos dois valores de ΔG°.", facts: () => [["ΔG° total", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "Potenciais padrão de redução, com as semirreações escritas como reduções. Quanto maior, mais forte é o agente oxidante à esquerda; quanto menor, mais forte é o agente redutor à direita. 2H⁺/H₂ é o zero.", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "A pilha formada por dois degraus: o mais alto é reduzido (cátodo), o mais baixo é oxidado (ânodo). E°pilha é a altura entre eles, sempre positiva para uma pilha galvânica.", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["ânodo | cátodo", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "A equação de Nernst para a pilha zinco–cobre, em função de log Q. E = E° em Q = 1; E cai 0.030 V a cada aumento de dez vezes em Q, chegando a 0 em Q = K.", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "Solução de sulfato de cobre(II). Os íons Cu²⁺ migram para o cátodo negativo; os íons SO₄²⁻, para o ânodo positivo.", facts: () => [['ions', "Cu²⁺, SO₄²⁻"]] },
  eanode: { text: "O ânodo, ligado ao terminal +. Os átomos de cobre são oxidados e se dissolvem: o eletrodo afina.", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "O cátodo, ligado ao terminal −. Os íons Cu²⁺ recebem elétrons e se depositam como cobre: o eletrodo engrossa.", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["cobre depositado", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "A bateria bombeia elétrons para fora do ânodo e para dentro do cátodo, contra o sentido em que a reação os empurraria sozinha.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "A fonte externa. Ela precisa fornecer mais que o valor de E°pilha para forçar a reação não favorecida.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};
