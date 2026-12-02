// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Bits e números", sub: "como uma máquina de chaves guarda um número",
    body: `
      <p class="lede">Dentro de um computador há apenas chaves, cada uma ligada ou desligada. Tudo o que ele guarda, de uma música a uma planilha, é escrito nesses dois estados.</p>
      <p>Uma chave guarda um <b>bit</b>, um 0 ou um 1. Oito bits formam um <b>byte</b>, e um byte tem 2${sup(M.N)} = ${M.SPAN} padrões possíveis. A figura mostra um: ${c(M.bin(M.BYTE))}.</p>
      <p>O que ele significa? Os bits não dizem. Lido como inteiro sem sinal, é ${M.BYTE}. Lido como texto, o ASCII associa ${M.BYTE} à letra ${c(`'${M.BYTE_CHAR}'`)}. Escrito para pessoas, é ${c(M.hex(M.BYTE))}. O significado vem da instrução que usa os bits, não dos bits.</p>
      <p>Este capítulo trata dos padrões que guardam números: inteiros positivos, negativos e frações. Cada formato tem um número fixo de bits, e é nesse limite que estão as surpresas: somas que dão a volta, positivos que viram negativos e decimais que não podem ser guardados com exatidão.</p>
    `,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "Um byte, três leituras",
  },
  {
    kicker: '1.1', title: "Valor posicional binário", sub: "cada posição vale o dobro da que está à sua direita",
    body: `
      <p class="lede">As posições decimais valem 1, 10, 100. As posições binárias valem 1, 2, 4, 8 e assim por diante: cada uma é 2 vezes a que está à sua direita.</p>
      <p>Em um número de 8 bits, as posições valem ${M.WEIGHTS.join(', ')}. A da esquerda é o <b>bit mais significativo</b>, a da direita o <b>menos significativo</b>. O valor é a soma dos pesos onde o bit é 1:</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>A figura lê os bits da esquerda para a direita e soma cada peso ao total acumulado.</p>
      <p><b>De decimal para binário.</b> Divida por 2 várias vezes; os restos, lidos do último ao primeiro, são os bits:</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>Lendo de baixo para cima: ${c(M.DIVS.map(d => d[2]).reverse().join(''))}. Com <i>n</i> bits, o maior valor sem sinal é 2${sup('n')} − 1: ${M.SPAN - 1} para 8 bits, ${big(2 ** 16 - 1)} para 16, ${big(2 ** 32 - 1)} para 32.</p>
    `,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "Somando os pesos",
  },
  {
    kicker: '1.2', title: "Hexadecimal", sub: "quatro bits por dígito",
    body: `
      <p class="lede">Longas fileiras de bits são difíceis de ler e fáceis de copiar errado. O hexadecimal, base 16, escreve-os de quatro em quatro.</p>
      <p>Quatro bits (um <b>nibble</b>) têm 16 padrões, exatamente os 16 dígitos hexadecimais: 0–9, depois A, B, C, D, E, F para 10 a 15. Assim, cada dígito hexadecimal representa um nibble, e um byte tem sempre dois dígitos hexadecimais.</p>
      <p>Divida ${c(M.bin(M.PLACE))} em ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))} e ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}: ${M.NIBBLES[0]} é ${c(M.HEX_DIGIT(M.NIBBLES[0]))} e ${M.NIBBLES[1]} é ${c(M.HEX_DIGIT(M.NIBBLES[1]))}, então o byte é ${c(M.hex(M.PLACE))}. Conferindo: ${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}.</p>
      <p>O prefixo ${c('0x')} indica um número hexadecimal em C, Java, Python e assembly. Você encontra o hexadecimal sempre que bits são mostrados a pessoas: endereços de memória (${c('0x7FFC0010')}), instruções de máquina e cores da web, em que #3D63A8 são três bytes: vermelho ${M.RGB[0]}, verde ${M.RGB[1]}, azul ${M.RGB[2]}.</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}
    `,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "Um byte como dois dígitos hexadecimais",
  },
  {
    kicker: '1.3', title: "Soma binária", sub: "os vai-uns passam para a esquerda",
    body: `
      <p class="lede">A soma binária é a soma em colunas que você aprendeu na escola, só que com dois dígitos.</p>
      <p>Em cada coluna, some os dois bits e o vai-um que chega. Os quatro casos:</p>
      ${tbl(["soma da coluna", 'write', "vai-um de saída"], [['0', '0', '0'], ['1', '1', '0'], ["2 (binário 10)", '0', '1'], ["3 (binário 11)", '1', '1']])}
      <p>A figura soma ${A.a} e ${A.b}, coluna a coluna, da direita para a esquerda. Os vai-uns (em vermelho) andam uma coluna para a esquerda a cada passo:</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>Isso é toda a soma em hardware. O capítulo 2 a constrói com portas lógicas: um pequeno circuito por coluna, o <b>somador completo</b>, com cada vai-um ligado à coluna seguinte. Como um vai-um pode atravessar todas as colunas, um somador largo leva tempo para estabilizar, o que influencia a velocidade máxima do processador.</p>
    `,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "Somando com vai-um",
  },
  {
    kicker: '1.4', title: "Overflow sem sinal", sub: "depois de 255 a contagem recomeça em 0",
    body: `
      <p class="lede">Um registrador guarda um número fixo de bits. Quando uma soma precisa de mais um, esse bit não tem para onde ir.</p>
      <p>Imagine todos os padrões de 8 bits em uma roda, com 0 no topo e contando no sentido horário até ${M.SPAN - 1}. Somar move no sentido horário. Depois de ${M.SPAN - 1}, o passo seguinte volta a 0, como o odômetro de um carro.</p>
      <p>${W.a} + ${W.b} = ${W.true} precisa de 9 bits (${c(W.true.toString(2))}). O registrador guarda os 8 de baixo: ${c(M.bin(W.kept))} = <b>${W.kept}</b>. O bit perdido é o <b>vai-um de saída</b>.</p>
      <p>Em geral, uma soma de <i>n</i> bits é a soma verdadeira <b>mod 2${sup('n')}</b>: aqui, ${W.true} − ${M.SPAN} = ${W.kept}. O overflow sem sinal ocorre exatamente quando há vai-um para fora do bit mais alto.</p>
      <p>C e C++ definem a aritmética sem sinal para dar a volta exatamente assim; o hardware o informa em uma <b>flag de carry</b> nos processadores que têm flags (x86 e Arm têm; o RISC-V deixa isso para uma comparação). Para o circuito, o overflow não é um erro: é o que significa largura fixa.</p>
    `,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "A roda sem sinal",
  },
  {
    kicker: '1.5', title: "Complemento de dois", sub: "números negativos na mesma roda",
    body: `
      <p class="lede">Para guardar números negativos, todo processador moderno usa o <b>complemento de dois</b>: a mesma roda, com a metade da esquerda lida como negativa.</p>
      <p>Andar no sentido anti-horário a partir de 0 é contar para baixo: um passo atrás de ${c('0000 0000')} é ${c('1111 1111')}, então esse padrão significa −1. Os padrões de ${c('1000 0000')} a ${c('1111 1111')} são −128 a −1. Um número de 8 bits com sinal vai de <b>${minus(M.RANGE[0])} a ${M.RANGE[1]}</b>; com <i>n</i> bits, de −2${sup('n−1')} a 2${sup('n−1')} − 1.</p>
      <p>Duas consequências. O bit mais alto é 1 exatamente quando o número é negativo, então funciona como <b>bit de sinal</b>. E a posição mais significativa vale −128 em vez de 128: ${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}.</p>
      <p><b>Para negar</b>, inverta todos os bits e some 1:</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["somar 1", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>Por que funciona: um número somado à sua inversão dá só 1s, que é −1, então a inversão é −<i>x</i> − 1, e somar 1 dá −<i>x</i>. A vantagem é que o somador não precisa de mudanças: a soma com e sem sinal usa o mesmo circuito. Só a leitura muda.</p>
    `,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "Negando 42",
  },
  {
    kicker: '1.6', title: "Overflow com sinal", sub: "quando dois positivos somam um negativo",
    body: `
      <p class="lede">Na roda com sinal, a borda perigosa não está no topo, mas embaixo, entre ${M.RANGE[1]} e ${minus(M.RANGE[0])}.</p>
      <p>${O.a} + ${O.b} = ${O.true}, além de ${M.RANGE[1]}. O somador produz ${c(M.bin(O.kept))}, os mesmos bits de ${O.kept} sem sinal, mas com sinal isso é <b>${minus(O.read)}</b>. Dois números positivos produziram um negativo.</p>
      <p>A regra: <b>o overflow com sinal ocorre só quando os dois operandos têm o mesmo sinal e o sinal do resultado é diferente.</b> Somar um positivo e um negativo nunca causa overflow: o resultado fica entre eles. Cruzar o topo da roda, de −1 para 0, é normal: ${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read}, com vai-um de saída mas sem overflow.</p>
      ${tbl(['sum', "vai-um de saída", "overflow com sinal"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>Portanto, o vai-um de saída indica overflow sem sinal e a regra do sinal indica overflow com sinal; são eventos diferentes. Em C, o overflow com sinal é comportamento indefinido, e bugs reais surgiram dele: um contador que passa do máximo do seu tipo vira negativo.</p>
    `,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "Cruzando a linha de overflow",
  },
  {
    kicker: '1.7', title: "Deslocamentos", sub: "multiplicar e dividir por potências de 2",
    body: `
      <p class="lede">Mover cada bit uma posição para a esquerda dobra o número, assim como acrescentar um 0 em decimal multiplica por 10.</p>
      <p><b>Deslocar para a esquerda</b> por <i>k</i> (${c('<<')}) move os bits <i>k</i> posições para a esquerda, traz 0s pela direita e multiplica por 2${sup('k')}: ${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out}, que é ${M.SHL.x} × ${2 ** M.SHL.k}. Os bits empurrados para fora da esquerda se perdem, então isso também pode causar overflow.</p>
      <p><b>Deslocar para a direita</b> tem dois tipos, conforme o que entra pela esquerda:</p>
      <ul><li><b>Lógico</b> traz 0s: correto para números sem sinal. ${c(M.bin(M.SRL.x))} vira ${c(M.bin(M.SRL.out))} = ${M.SRL.out}.</li>
      <li><b>Aritmético</b> copia o bit de sinal: correto para números com sinal. O mesmo ${c(M.bin(M.SRA.x))} (−${M.NEG}) vira ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}.</li></ul>
      <p>Um deslocamento aritmético para a direita por <i>k</i> divide por 2${sup('k')} e arredonda em direção a −∞: −7 ${c('>>')} 1 é −4, não −3. O RISC-V tem os dois: ${c('srl')} e ${c('sra')}.</p>
      <p>Os compiladores transformam multiplicações por constantes em deslocamentos e somas, porque um deslocamento é uma operação barata: <i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1).</p>
    `,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "Deslocando para a esquerda e para a direita",
  },
  {
    kicker: '1.8', title: "Ponto flutuante", sub: "IEEE 754: notação científica em binário",
    body: `
      <p class="lede">Para frações e para números muito grandes ou muito pequenos, os processadores usam a notação científica binária, padronizada como <b>IEEE 754</b>.</p>
      <p>Um número é escrito como ±1.<i>f</i> × 2${sup('e')}, e um float de 32 bits de <b>precisão simples</b> guarda três campos:</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0 positivo, 1 negativo"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias} (o viés), então expoentes negativos não precisam de sinal`], ['fraction', M.F.frac, "os bits depois da vírgula binária; o 1 inicial fica implícito"]])}
      <p><b>Codificando ${minus(M.FLT)}.</b> Em binário, 6.25 é ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}. Então:</p>
      <ul><li>sinal ${M.FLT_S} (negativo);</li><li>expoente ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))};</li><li>fração ${c('1001')} seguida de 19 zeros.</li></ul>
      <p>Todos os 32 bits: ${c(M.hex(M.FLT_BITS, 8))}. A decodificação faz o caminho inverso: (−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}.</p>
      <p>Os padrões do expoente só com 0s e só com 1s são reservados: só 0s para o zero e os minúsculos números <b>subnormais</b>, só 1s para ±infinito e NaN (“not a number”, o resultado de 0 ÷ 0). O <b>double</b> de 64 bits tem 11 bits de expoente (viés 1023) e 52 bits de fração.</p>
    `,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "−6.25 como float de 32 bits",
  },
  {
    kicker: '1.9', title: "Arredondamento e precisão", sub: "os intervalos entre floats aumentam",
    body: `
      <p class="lede">Um float tem um número fixo de bits de fração, então entre cada potência de 2 e a seguinte ele só guarda certa quantidade de valores, igualmente espaçados.</p>
      <p>A figura mostra um float de brinquedo com ${M.TOY.frac} bits de fração: ${2 ** M.TOY.frac} valores em cada trecho de 2${sup('e')} a 2${sup('e+1')}. Entre 1 e 2 eles ficam a ${M.GAP(0)} de distância; entre 8 e 16, a ${M.GAP(3)}. O intervalo dobra a cada potência de 2, então a precisão <b>relativa</b> se mantém. Um valor pedido que cai entre dois é arredondado para o mais próximo.</p>
      <p>Um float de precisão simples tem 23 bits de fração, ou seja, 24 bits significativos. Além de 2${sup(24)} = ${big(M.BIG)} o intervalo é 2, e ${big(M.BIG + 1)} é guardado como ${big(M.BIG_NEXT)}. Isso dá cerca de 7 dígitos decimais de precisão; um double tem cerca de 16.</p>
      <p><b>Decimais não são exatos.</b> 0.1 em binário se repete para sempre (${c('0.000110011001…')}), como 1/3 em decimal. Um float guarda o valor mais próximo que consegue: ${M.TENTH.toPrecision(12)}…. Por isso, em doubles, 0.1 + 0.2 dá ${M.SUM}, o código deve comparar floats com uma tolerância, nunca com ${c('==')}, e o dinheiro é contado em centavos inteiros.</p>
    `,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "Valores que um float pode guardar",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `Um byte: oito bits, ${M.SPAN} padrões. Suas posições valem ${M.WEIGHTS.join(', ')}.`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "Os mesmos bits lidos de três formas. A instrução que os usa decide qual.", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "Cada 1 contribui com o peso da sua posição; cada 0 não contribui com nada.", facts: () => [['bits', M.bin(M.PLACE)], ["pesos dos 1s", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "O total acumulado, em uma escala de 0 a 256.", facts: s => [["até agora", M.placeAt(at(s, 'place')).sum], ["os oito bits", M.PLACE]] },
  nibbles: { text: "Quatro bits têm 16 padrões: um dígito hexadecimal.", facts: () => M.NIBBLES.map((n, h) => [h ? "nibble baixo" : "nibble alto", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "Dígitos hexadecimais 0–9 e A–F (10–15): dois por byte.", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "Os dois números a somar.", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "Uma coluna que soma 2 ou 3 escreve seu bit baixo e leva 1 para a coluna seguinte.", facts: s => [["colunas prontas", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["vai-uns de 1", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "A soma, escrita coluna a coluna da direita para a esquerda.", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `Todos os ${M.SPAN} padrões de 8 bits. Somar move no sentido horário; depois de ${M.SPAN - 1} vem 0.`, facts: () => [['range', `0 a ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}: o ponteiro passa de ${M.SPAN - 1} e cai em ${W.kept}.`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["soma verdadeira", W.true], ['kept', `${W.true} mod ${M.SPAN} = ${W.kept}`]] },
  word8: { text: "O registrador guarda 8 bits. O nono, o vai-um de saída, se perde (ou fica em uma flag).", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["vai-um de saída", w.passed ? 1 : 0]]; } },
  swheel: { text: `Os mesmos padrões lidos em complemento de dois: ${minus(M.RANGE[0])} a ${M.RANGE[1]}. O bit mais alto é 1 em todo número negativo.`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "Negação: inverta todos os bits e depois some 1.", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `O overflow com sinal é cruzar a linha entre ${M.RANGE[1]} e ${minus(M.RANGE[0])}. Cruzar de −1 para 0 é normal.`, facts: () => [["overflow quando", "operandos de mesmo sinal, resultado de sinal oposto"]] },
  opointer: { text: `${O.a} + ${O.b}: a soma verdadeira ${O.true} não cabe, e os bits são lidos como ${minus(O.read)}.`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "Deslocar para a esquerda por k: multiplica por 2ᵏ, entram 0s pela direita.", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "Deslocamento aritmético para a direita: o bit de sinal é copiado, então um número negativo continua negativo.", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["em vez disso, lógico", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "Precisão simples: 1 bit de sinal, 8 bits de expoente, 23 bits de fração.", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `Valor = (−1)^s × 1.f × 2^(expoente − ${M.F.bias}).`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `Todos os valores de um float de brinquedo com ${M.TOY.frac} bits de fração: o intervalo dobra a cada potência de 2.`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "Um valor pedido e o mais próximo que o formato guarda.", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};
