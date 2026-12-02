// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: "Capítulo 7 · IB SEHS HL", title: "Fadiga e recuperação", sub: "por que os músculos se cansam e como se recuperam",
    body: `
<p class="lede">A <b>fadiga</b> é uma queda na capacidade de produzir força ou potência, provocada pelo exercício e revertida pelo repouso. As suas causas dependem do exercício: um sprint cansa um músculo de um jeito diferente de uma maratona.</p>
<p>Um teste de sprints repetidos a mostra. Um jogador hipotético faz ${M.SPR.n} sprints de ${M.SPR.work} s com ${M.SPR.rest} s de descanso entre eles, e a potência máxima é medida em cada um:</p>
${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["potência de pico (W)", ...M.POWER]])}
<p>Um <b>índice de fadiga</b> resume quanto a potência caiu:</p>
<div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
<p>A potência cai mais depressa nos primeiros sprints, porque os estoques de fosfocreatina se esgotam mais depressa do que ${M.SPR.rest} s de descanso conseguem refazer, e depois se estabiliza, à medida que o sistema aeróbico fornece mais energia. Um jogador mais bem condicionado, com recuperação mais rápida da PCr, tem um índice de fadiga menor.</p>
<p>Este capítulo separa <b>onde</b> a fadiga surge (central ou periférica), depois <b>o que</b> a causa (esgotamento de PCr e de glicogênio, H⁺, desidratação e calor), depois como o corpo se <b>recupera</b> e o que acontece quando a recuperação não basta: o overtraining (sobretreinamento).</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "Sprints repetidos",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Fadiga central e periférica", sub: "no sistema nervoso, ou no próprio músculo",
    body: `
<p class="lede">A força precisa de uma cadeia ininterrupta do cérebro às pontes cruzadas. A fadiga pode surgir em qualquer ponto dela.</p>
${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
<p>A <b>fadiga central</b> é uma queda no estímulo que o sistema nervoso envia aos músculos: menos unidades motoras recrutadas, disparando com menos frequência. O músculo ainda poderia se contrair com mais força se fosse estimulado diretamente. Entre as causas estão:</p>
<ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
<p>Ela é protetora: o cérebro reduz o estímulo antes que os músculos ou a temperatura do corpo cheguem a um estado perigoso, e é por isso que a fadiga é sentida antes da exaustão verdadeira, e por isso que a motivação, a música ou uma torcida podem mudar o desempenho.</p>
<p>A <b>fadiga periférica</b> surge na junção neuromuscular ou além dela, na própria fibra muscular. Entre as causas estão:</p>
<ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
<p>Na figura, os potenciais de ação (azuis) levam o estímulo pela cadeia; os elos iluminados alternam entre os locais central e periférico. Na maioria dos exercícios reais, os dois contribuem.</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "Do cérebro ao músculo",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Depleção de fosfocreatina", sub: "a fadiga dos esforços curtos e máximos",
    body: `
<p class="lede">Em esforços máximos de alguns segundos, o ATP é refeito principalmente a partir da fosfocreatina (PCr). O estoque é pequeno e, à medida que se esgota, a potência cai.</p>
<p>Na figura ilustrativa, um sprint de ${M.PCR.sprint} s deixa cerca de ${f(M.pcrEnd)}% da PCr de repouso. A recuperação é aeróbica: as mitocôndrias refazem a PCr usando o ATP da fosforilação oxidativa, então precisa de oxigênio e de tempo. Com uma meia-vida de cerca de ${M.PCR.half} s, a parte da PCr gasta que já voltou é</p>
<div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["% restaurado", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
<p>É por isso que os intervalos de descanso no treino de sprint são longos (2–3 minutos ou mais) quando o objetivo é a qualidade, e curtos quando o objetivo é treinar a tolerância à fadiga. O fosfato inorgânico (Pi), liberado quando a PCr é usada, também se acumula e reduz diretamente a força das pontes cruzadas, então soma-se à fadiga.</p>
<p>Treinar o sistema aeróbico acelera a recuperação da PCr, o que ajuda os jogadores a repetir sprints. Os suplementos de creatina aumentam o estoque de PCr e ajudam em esforços repetidos de alta intensidade.</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "PCr usada e refeita",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Depleção de glicogênio", sub: "a fadiga das provas longas de resistência",
    body: `
<p class="lede">Em exercícios com mais de cerca de 90 minutos em bom ritmo, o limite costuma ser o combustível: o glicogênio dos músculos e do fígado fica baixo.</p>
<ul>
<li>À medida que o <b>glicogênio muscular</b> cai, as fibras não conseguem mais manter a glicólise rápida o bastante, e a oxidação de gordura não consegue fornecer ATP tão depressa. O ritmo precisa cair: na corrida de maratona, é “bater na parede”.</li>
<li>À medida que o <b>glicogênio hepático</b> cai, a glicose no sangue diminui (hipoglicemia). O cérebro depende de glicose, então isso causa fadiga <b>central</b>: tontura, má concentração e perda de estímulo.</li>
</ul>
<p>Na figura ilustrativa, um ciclista que bebe só água leva o glicogênio muscular ao nível da “parede” depois de cerca de ${Math.round(M.wallAt(M.GLY.without))} minutos. Tomar ${M.CARB_H} g de carboidrato por hora mantém a glicose no sangue e poupa parte do glicogênio muscular, adiando isso para cerca de ${Math.round(M.wallAt(M.GLY.with))} minutos.</p>
<p>O esgotamento do glicogênio também é específico por fibra: as fibras de contração lenta esvaziam primeiro em ritmo moderado; uma arrancada no fim recruta fibras de contração rápida cujo glicogênio ainda resta, até que ele também acabe.</p>
<p>A prevenção segue as estratégias de abastecimento: treinar o sistema aeróbico (mais gordura usada em um dado ritmo), fazer a sobrecarga de carboidratos antes de provas longas, comer carboidrato antes e durante e manter um ritmo uniforme.</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "Glicogênio em um longo passeio de bicicleta",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺ e acidose", sub: "a fadiga dos esforços intensos que duram cerca de um minuto",
    body: `
<p class="lede">Quando a glicólise anaeróbica corre rápido, os íons de hidrogênio se acumulam no músculo mais depressa do que podem ser tamponados ou removidos, e o pH cai.</p>
<p>O pH é uma escala logarítmica: [H⁺] = 10<sup>−pH</sup> mol/L. Na figura hipotética, o pH do músculo cai de ${f(M.PH.rest, 1)} para ${f(M.PH.end, 1)}:</p>
<div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
<p>uma queda de “apenas” ${f(M.PH.rest - M.PH.end, 1)} unidade é ${f(M.H_RATIO, 1)} vezes mais íons de hidrogênio (${Math.round(M.hplus(M.PH.rest))} a ${Math.round(M.hplus(M.PH.end))} nmol/L).</p>
<p>Como se acredita que a acidose contribui para a fadiga:</p>
<ul>
<li>ela inibe a <b>fosfofrutoquinase (PFK)</b>, desacelerando a glicólise;</li>
<li>ela interfere na liberação de <b>cálcio</b> e na ligação do cálcio à troponina, reduzindo a formação de pontes cruzadas;</li>
<li>ela estimula os receptores de dor, somando-se à sensação de esforço (um efeito central).</li>
</ul>
<p>O lactato em si já não é visto como a causa: ele é um combustível, e a fadiga desses esforços vem do H⁺ junto com o fosfato inorgânico. O bicarbonato do sangue tampona o H⁺ (e os suplementos de bicarbonato de sódio podem ajudar em provas de 1 a 7 minutos); o treino aumenta a capacidade tampão do músculo e a sua capacidade de remover H⁺ e lactato.</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "Uma fibra se tornando ácida",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Desidratação e hipertermia", sub: "a fadiga do exercício no calor",
    body: `
<p class="lede">O músculo em exercício libera a maior parte da sua energia como calor. Em condições quentes e úmidas, perder esse calor passa a ser o limite, e a desidratação piora as coisas.</p>
<ul>
<li><b>Disputa por sangue:</b> o sangue é necessário tanto aos músculos quanto à pele para perder calor. À medida que o volume plasmático cai com o suor, o volume sistólico cai e a frequência cardíaca sobe (desvio cardiovascular); sobra menos sangue para qualquer um dos dois.</li>
<li><b>Menos resfriamento:</b> um atleta desidratado transpira menos e manda menos sangue à pele, então a temperatura central sobe mais depressa.</li>
<li><b>Um freio protetor:</b> quando a temperatura central e a do cérebro se aproximam de cerca de ${M.HEAT.critical} °C, o cérebro reduz o estímulo aos músculos: fadiga <b>central</b> que protege contra a insolação.</li>
</ul>
<p>Na figura ilustrativa, um corredor que bebe para repor o suor se estabiliza perto de ${f(M.HEAT.fluids, 1)} °C depois de uma hora, enquanto o mesmo corredor sem líquido ultrapassa ${M.HEAT.critical} °C depois de cerca de ${Math.round(M.critAt)} minutos.</p>
<p>O glicogênio também é usado mais depressa no calor. Prevenção: aclimatar-se (10–14 dias de treino no calor aumentam o volume plasmático e a taxa de suor e baixam a temperatura central em um dado ritmo), hidratar-se antes e durante, resfriar previamente o corpo (bebidas geladas, coletes de resfriamento) e ajustar o ritmo e o horário.</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "Temperatura central no calor",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Recuperação: EPOC", sub: "para que serve o oxigênio extra depois do exercício",
    body: `
<p class="lede">Depois do exercício, o consumo de oxigênio fica acima do de repouso por minutos a horas. Esse consumo excessivo de oxigênio pós-exercício (EPOC) paga a restauração do corpo.</p>
${tbl(['component', 'when', "o que ele restaura"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
<p>Na figura hipotética, o consumo cai de ${f(M.vo2At(0), 1)} L/min de volta para ${M.EP.rest} L/min. Nos ${M.EP.span} minutos mostrados, o componente rápido consome cerca de ${f(M.EP_FAST, 1)} L de oxigênio e o componente lento cerca de ${f(M.EP_SLOW, 1)} L: o componente lento é menor por minuto, mas dura muito mais.</p>
<ul>
<li>O <b>componente rápido</b> termina em sua maior parte em 2–3 minutos. É por isso que a PCr é em grande parte restaurada em poucos minutos de descanso.</li>
<li>O <b>componente lento</b> cobre a remoção do lactato (a maior parte é oxidada como combustível; parte é refeita em glicose no fígado), o trabalho extra de um coração e de músculos respiratórios que ainda trabalham forte, a temperatura corporal elevada e os efeitos de hormônios como a adrenalina. Depois de exercícios longos ou muito intensos, ele pode durar horas.</li>
</ul>
<p>Tudo o que acelera a volta do corpo ao repouso, de uma desaceleração ativa ao resfriamento no calor, encurta o componente lento.</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "EPOC rápido e lento",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Ressíntese de glicogênio", sub: "reabastecer leva um dia, e o momento importa",
    body: `
<p class="lede">Depois de um exercício de resistência exaustivo, o glicogênio leva muito mais tempo para se refazer do que a PCr: cerca de um dia com carboidrato suficiente, e mais sem ele.</p>
${tbl(["após o exercício", "taxa (ilustrativa)", "de volta ao completo"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `, depois de ${p.delay} h a uma taxa menor` : ''}`, M.rsHours(p) > M.RS.span ? `mais de ${M.RS.span} h` : `cerca de ${Math.round(M.rsHours(p))} h`]))}
<p>Tomando a taxa ilustrativa de ${plan('early').rate} mmol/kg por hora, de ${M.RS.from} a ${M.RS.full} mmol/kg leva</p>
<div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
<ul>
<li><b>Momento:</b> as primeiras horas depois do exercício são as mais rápidas, porque o músculo está mais sensível à insulina e a glicogênio sintase está mais ativa. Comer carboidrato (${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg por hora nas primeiras ${M.RECOVER.h} h) logo em seguida importa mais quando o próximo treino é dentro de um dia.</li>
<li><b>Quantidade:</b> uma dieta pobre em carboidrato deixa os estoques abaixo do normal mesmo depois de 2 dias.</li>
<li>Acrescentar proteína ao lanche de recuperação ajuda a reparar o músculo e pode ajudar a síntese de glicogênio quando a ingestão de carboidrato é baixa.</li>
</ul>
<p>Então os atletas que treinam duas vezes por dia, ou em torneios, reabastecem de imediato; com alguns dias entre as provas, o total diário de carboidrato importa mais que o momento.</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "Reabastecendo o glicogênio",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Recuperação ativa e passiva; sono", sub: "continue se movendo com suavidade e depois durma o suficiente",
    body: `
<p class="lede">O modo como um atleta passa as horas depois de um exercício intenso muda a rapidez com que ele se recupera.</p>
<p>A <b>recuperação ativa</b> (corrida leve, natação ou ciclismo de baixa intensidade) mantém o sangue fluindo pelos músculos. As fibras musculares em atividade, o coração e o fígado captam o lactato e o usam, então o lactato do sangue cai mais depressa do que no repouso total (<b>recuperação passiva</b>). Na figura ilustrativa, começando em ${M.LR.start} mmol/L:</p>
${tbl(['', `após ${M.LR.at} min`], [["recuperação ativa", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["recuperação passiva", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
<p>A recuperação ativa é mais útil entre baterias, rodadas ou partidas no mesmo dia. O repouso passivo ainda é necessário para refazer a PCr entre sprints, em que qualquer trabalho extra a atrasaria.</p>
<p>O <b>sono</b> é a ferramenta de recuperação mais importante. O hormônio do crescimento é liberado principalmente no sono profundo, apoiando o reparo dos tecidos; o sono restaura o sistema nervoso e a função imunológica. Os adultos precisam de cerca de ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]} horas por noite e os adolescentes de ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]}. Dormir pouco piora o tempo de reação, a resistência, o humor e a tomada de decisões e está ligado a mais lesões e doenças. Cochilos, horários de dormir regulares e limitar telas e cafeína no fim do dia ajudam.</p>
<p>A nutrição e a reidratação (páginas anteriores) completam o quadro da recuperação.</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "Recuperação ativa e passiva",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Imersão em água fria e outras estratégias", sub: "o que as evidências mostram e o que não mostram",
    body: `
<p class="lede">Os banhos de gelo são comuns depois das partidas. As evidências a favor deles são reais, mas limitadas, e dependem do objetivo.</p>
<p>Um protocolo comum é a imersão até a cintura ou o peito em água a ${M.CWI.range[0]}–${M.CWI.range[1]} °C por ${M.CWI.dur[0]}–${M.CWI.dur[1]} minutos (na figura: ${M.CWI.temp} °C por ${M.CWI.min} minutos). Mecanismos propostos: o resfriamento reduz a temperatura dos tecidos e desacelera a condução nervosa (menos dor); os vasos sanguíneos das pernas se contraem, o que pode limitar o inchaço; e a pressão da água empurra o líquido das pernas de volta ao coração.</p>
<ul>
<li><b>O que os estudos tendem a mostrar:</b> a imersão em água fria pode reduzir a dor muscular e a fadiga percebida no dia ou nos dois dias seguintes e pode ajudar o desempenho quando as provas ficam próximas umas das outras.</li>
<li><b>O que eles não mostram com clareza:</b> efeitos grandes ou consistentes sobre a rapidez com que a função muscular realmente se recupera; muitos estudos são pequenos, e os atletas sabem se foram imersos, então é difícil excluir efeitos de placebo.</li>
<li><b>Um possível custo:</b> constatou-se que a imersão regular em água fria logo depois do treino de força reduz os ganhos de longo prazo em tamanho e força dos músculos, provavelmente por amortecer a inflamação e a sinalização que impulsionam a adaptação.</li>
</ul>
<p>Então ela serve mais a torneios e a calendários apertados do que a blocos de treino em que o objetivo é a adaptação. As <b>roupas de compressão</b> e a <b>massagem</b> mostram pequenos efeitos sobre a dor e a recuperação percebida. Nada disso substitui o sono, a comida e o descanso planejado.</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "Um banho de gelo",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Overtraining", sub: "quando a recuperação não acompanha",
    body: `
<p class="lede">O treino intenso deve causar fadiga de curto prazo. O problema começa quando a carga continua a superar a capacidade de recuperação.</p>
${tbl(['state', "o desempenho se recupera em"], M.OVER.map(o => [o.name, o.back]))}
<ul>
<li>O <b>overreaching funcional</b> é um período curto e planejado de sobrecarga: o desempenho cai e depois supercompensa depois de alguns dias de treino mais leve. Faz parte de uma boa periodização.</li>
<li>O <b>overreaching não funcional</b> dura mais: semanas a meses para se recuperar, sem ganho no final.</li>
<li>A <b>síndrome de overtraining</b> (sobretreinamento) é um declínio de longo prazo do desempenho apesar do descanso, que dura meses ou mais.</li>
</ul>
<p>Os sinais incluem desempenho em queda apesar do treino, fadiga persistente e pernas pesadas, alterações de humor (irritabilidade, pouca motivação, depressão), sono ruim, infecções frequentes, perda de apetite e de peso e mudanças na frequência cardíaca de repouso ou na variabilidade da frequência cardíaca. Nenhum teste único a confirma; é preciso descartar outras causas (doença, baixa disponibilidade de energia, anemia).</p>
<p>Prevenção: periodizar o treino com semanas de recuperação, aumentar a carga gradualmente, comer o bastante, dormir o bastante e <b>monitorar</b>: carga de treino e RPE (percepção subjetiva de esforço), questionários de humor, sono e frequência cardíaca de repouso. O tratamento é o descanso, às vezes por meses, e é por isso que preveni-la importa tanto.</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "Três resultados de um bloco intenso",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["aqui a fadiga é", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name} (ilustrativo).`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}: desempenho de volta em ${o.back} (ilustrativo).`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × o início`]] }; };
export const PLATES = {
  power: { text: "Potência máxima em cada sprint (hipotética).", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "O índice de fadiga: quanto a potência caiu, como % da maior.", facts: () => [["índice de fadiga", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "Potenciais de ação levando o estímulo. Com fadiga central, eles chegam com menos frequência.", facts: () => [["causas centrais", M.CENTRAL.length], ["causas periféricas", M.PERIPHERAL.length]] },
  sprint: { text: `Um sprint máximo de ${M.PCR.sprint} s.`, facts: () => [["PCr restante", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "Fosfocreatina muscular: usada no sprint, refeita de forma aeróbica na recuperação (ilustrativo).", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "Quanto da PCr usada voltou depois de cada descanso.", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "Glicogênio muscular em um passeio de bicicleta só com água (ilustrativo).", facts: () => [["no limite após", `cerca de ${Math.round(M.wallAt(M.GLY.without))} min`]] },
  with: { text: `Glicogênio muscular com ${M.CARB_H} g de carboidrato por hora (ilustrativo).`, facts: () => [["no limite após", `cerca de ${Math.round(M.wallAt(M.GLY.with))} min`]] },
  wall: { text: "O nível em que o ritmo precisa cair.", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "O sarcoplasma de uma fibra muscular, onde corre a glicólise.", facts: () => [['buffers', "proteínas, fosfato, bicarbonato (no sangue)"]] },
  hions: { text: "Íons de hidrogênio: desenhados em proporção à sua concentração.", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "pH do músculo: uma escala logarítmica, então pequenas quedas são grandes aumentos de H⁺.", facts: () => [['rest', f(M.PH.rest, 1)], ["fim de um minuto intenso", f(M.PH.end, 1)], ["razão de H⁺", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "Temperatura central sem líquido (ilustrativo).", facts: () => [["após 60 min", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`passa de ${M.HEAT.critical} °C em`, `cerca de ${Math.round(M.critAt)} min`]] },
  fluids: { text: "Temperatura central bebendo para repor o suor (ilustrativo).", facts: () => [["após 60 min", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "Perto desta temperatura central, o cérebro reduz o estímulo aos músculos.", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["oxigênio (figura)", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["oxigênio (figura)", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "Consumo de oxigênio na recuperação (hipotético).", facts: () => [["ao fim do exercício", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "Estoques de glicogênio muscular cheios (ilustrativo).", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "Recuperação ativa: o lactato do sangue cai mais depressa (ilustrativo).", facts: () => [[`após ${M.LR.at} min`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "Recuperação passiva: em repouso total (ilustrativo).", facts: () => [[`após ${M.LR.at} min`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `${M.LR.at} minutos de recuperação.`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "Um banho de gelo.", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} min`]] },
  water: { text: "Água fria: pode reduzir a dor por um ou dois dias; o uso regular depois do treino de força pode reduzir os ganhos.", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "Imerso até a cintura.", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "Ondulações na superfície.", facts: () => [['moves', "enquanto o atleta se acomoda"]] },
  thermo: { text: "A temperatura da água.", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
