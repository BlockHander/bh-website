// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `uma sessão de ${M.SESSION.min} minutos avaliada em ${M.SESSION.rpe} dá ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} unidades arbitrárias (UA)`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Lesões", sub: "fatores de risco intrínsecos e extrínsecos",
    body: `
      <p class="lede">A maioria das lesões esportivas não é azar. Elas acontecem quando a carga sobre um tecido excede o que ele suporta, e muitas coisas, dentro do atleta e ao redor dele, mudam os dois lados dessa balança.</p> <p>Os fatores de risco <b>intrínsecos</b> pertencem ao atleta; os <b>extrínsecos</b> vêm de fora. A figura ilumina cada um em sequência:</p> ${tbl(['factor', 'type', "por que importa"], M.RISKS.map(r => [r.name, r.kind, r.why]))} <p>Os fatores se combinam. Um jogador cansado (intrínseco) em um campo molhado (extrínseco) no fim de uma semana cheia de jogos (extrínseco) corre um risco muito maior do que qualquer fator isolado sugere. Uma lesão anterior é o melhor preditor isolado, e é por isso que a reabilitação completa importa tanto.</p> <p>Alguns fatores podem ser mudados (condicionamento, técnica, carga, equipamento, pisos) e outros não (idade, sexo, lesão anterior). A prevenção se concentra no primeiro grupo e faz triagem do segundo para que os atletas em risco recebam atenção extra.</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "Fatores de risco de lesão",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "Lesões agudas e por uso excessivo", sub: "uma carga grande, ou muitas pequenas",
    body: `
      <p class="lede">Todo tecido tem uma capacidade: a carga que ele suporta antes de falhar. Uma lesão é aguda ou crônica conforme o modo como essa capacidade é excedida.</p> <ul> <li>As lesões <b>agudas</b> acontecem de repente, por um único evento identificável: uma carga isolada muito acima da capacidade (um carrinho, uma queda, uma aterrissagem mal calculada). A dor e o inchaço são imediatos. Entorses, distensões, fraturas, luxações e concussões costumam ser agudas.</li> <li>As lesões <b>crônicas (por sobrecarga)</b> se acumulam aos poucos, por cargas repetidas, cada uma bem dentro da capacidade. Se o tecido não se repara por completo entre as sessões, sua capacidade vai caindo até que uma carga comum seja demais. Não há um único momento da lesão; a dor começa leve, durante ou depois do exercício, e piora.</li> </ul> <p>No painel ilustrativo da direita, cada sessão diária carrega o tecido com ${M.REP.load} da sua capacidade inicial. Cada uma custa ${M.REP.damage} de capacidade, mas um dia de recuperação restaura apenas ${M.REP.repair}, uma perda líquida de ${f(M.REP.damage - M.REP.repair, 3)} por dia. A capacidade cai de ${M.CAP0} para ${M.REP.load} em (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} sessões: no dia ${M.N_FAIL}, a sessão habitual causa a lesão.</p> ${tbl(["lesão por uso excessivo", "caso típico"], M.OVERUSE.map(o => [o.name, o.ex]))} <p>As lesões por sobrecarga vêm principalmente de erros de treino: demais, cedo demais, com frequência demais, pouco descanso. São comuns em esportes de resistência e repetitivos e em jovens atletas, cujos ossos e inserções de tendões em crescimento são vulneráveis.</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "Aguda e por uso excessivo",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Lesões de partes moles", sub: "entorses, distensões e contusões",
    body: `
      <p class="lede">Os tecidos moles (ligamentos, músculos, tendões) são os mais lesionados. Eles são nomeados pelo tecido que falha.</p> ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))} <p>Entorses e distensões são <b>graduadas</b> conforme a parte do tecido que se rompeu. Na figura, as fibras de colágeno de um ligamento e de uma unidade músculo-tendão se rompem à medida que o grau sobe:</p> ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))} <p>Uma <b>contusão</b> é um hematoma: uma pancada direta esmaga o músculo contra o osso e o sangramento (um hematoma) se espalha pelo tecido. Uma contusão profunda na coxa que seja massageada ou aquecida cedo demais pode levar à formação de osso no músculo (miosite ossificante), uma razão para o tratamento inicial ser suave.</p> <p>As distensões musculares são mais comuns em músculos biarticulares trabalhando de forma excêntrica em alta velocidade: os isquiotibiais na corrida de velocidade, a panturrilha (gastrocnêmio) na impulsão. As entorses de ligamento são mais comuns no tornozelo, quando o pé gira para dentro (inversão).</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "Entorse, distensão e contusão",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Lesões ósseas: fraturas", sub: "como os ossos se quebram, e por que o padrão revela a força",
    body: `
      <p class="lede">Uma fratura é uma quebra em um osso. A direção e o tipo da força deixam sua marca no padrão da quebra.</p> ${tbl(['fracture', "como se apresenta e o que causa"], M.FRACTURES.map(x => [x.name, x.is]))} <p>Uma fratura também pode ser <b>fechada</b> (simples), em que ${M.OPEN_CLOSED.closed}, ou <b>aberta</b> (exposta), em que ${M.OPEN_CLOSED.open}.</p> <p>Sinais: dor em um ponto do osso, inchaço, deformidade, perda de função, às vezes uma sensação de atrito (crepitação). Uma radiografia confirma; uma fratura por estresse pode não aparecer por duas ou três semanas, e uma ressonância magnética ou cintilografia óssea a encontra antes.</p> <p>As <b>fraturas por estresse</b> são lesões por sobrecarga: a carga repetida causa microdanos mais rápido do que o osso se remodela. São comuns em corredores (tíbia, metatarsos) após aumentos súbitos da quilometragem, e mais prováveis com baixa disponibilidade de energia e, em atletas mulheres, com distúrbios menstruais (baixa densidade óssea).</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "Tipos de fratura",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Lesões articulares", sub: "o LCA, os meniscos e a luxação",
    body: `
      <p class="lede">Uma articulação é mantida unida por ligamentos, cartilagem e pelos músculos ao redor. As lesões articulares podem encerrar temporadas porque os tecidos envolvidos cicatrizam devagar ou nunca.</p> <p><b>Ligamento cruzado anterior (LCA).</b> Dentro do joelho, o LCA vai da parte de trás do fêmur à parte da frente da tíbia e impede que a tíbia deslize para a frente sob o fêmur (o LCP impede que deslize para trás). Na figura, a tíbia é puxada para a frente, como em um teste clínico (de Lachman): com o LCA intacto, ela se move cerca de ${M.KNEE.normal} mm; depois da ruptura, muito mais (números ilustrativos). Uma diferença de ${M.SIDE_DIFF} mm ou mais entre os lados em um artrômetro sugere ruptura.</p> <p>A maioria das rupturas do LCA é <b>sem contato</b>, durante:</p> <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul> <p>Um LCA rompido não cicatriza sozinho; os atletas que querem voltar a esportes com mudanças de direção costumam reconstruí-lo com um enxerto de tendão e depois passam 9 meses ou mais em reabilitação. Os <b>meniscos</b>, almofadas de cartilagem que distribuem a carga pelo joelho, muitas vezes se rompem ao mesmo tempo por torção.</p> <p><b>Luxação</b>: os ossos de uma articulação são forçados a perder totalmente o contato (parcialmente: subluxação). A do ombro é a mais comum, com a cabeça do úmero empurrada para a frente para fora da cavidade rasa por uma queda sobre o braço estendido e girado para fora. Os ligamentos e a cápsula articular são esticados ou rompidos, então ela pode acontecer de novo.</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "O LCA no joelho",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Concussão", sub: "uma lesão cerebral causada por pancada; retorno gradual ao esporte",
    body: `
      <p class="lede">A concussão é uma lesão cerebral causada por uma pancada na cabeça, ou no corpo, que sacode a cabeça. A maioria não envolve perda de consciência, e é por isso que tantas passam despercebidas.</p> <p>O cérebro flutua no líquido cefalorraquidiano dentro do crânio. Quando a cabeça é atingida ou parada de repente, o crânio muda de velocidade primeiro; o cérebro se atrasa, bate no crânio do lado do impacto (<b>golpe</b>) e depois rebate contra o lado oposto (<b>contragolpe</b>). A rotação da cabeça também cisalha fibras nervosas. O dano é no funcionamento das células cerebrais, e em geral não é algo que um exame de imagem comum consiga ver.</p> <p>Os sinais e sintomas podem aparecer na hora ou ao longo de horas:</p> <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul> <p>A regra é <b>"na dúvida, tire o atleta de jogo"</b>: um atleta com suspeita de concussão sai da partida e não volta no mesmo dia. Uma segunda pancada antes da recuperação pode ser muito mais grave. O retorno segue uma estratégia gradual, cada etapa durando pelo menos ${M.STEP_H} horas, voltando uma etapa se os sintomas reaparecerem:</p> ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))} <p>Assim, mesmo que cada etapa seja concluída na primeira tentativa, o retorno ao esporte acontece no mínimo ${M.MIN_DAYS} dias após o início da etapa 1; crianças e adolescentes costumam ser conduzidos com mais cautela.</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "Golpe e contragolpe",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Prevenindo lesões: aquecimento e mais", sub: "por que um músculo aquecido se rompe com menos facilidade",
    body: `
      <p class="lede">A prevenção ataca os fatores de risco que podem ser mudados. O aquecimento é o mais conhecido, e funciona em parte mudando os próprios tecidos.</p> ${tbl(["parte do aquecimento", "o que faz"], M.WARMUP.map(w => [w.name, w.is]))} <p>Uma unidade músculo-tendão aquecida é mais complacente: ela estica mais e absorve mais energia antes de falhar. A figura mostra o padrão encontrado em testes de laboratório, com curvas ilustrativas: a área sob cada curva de tensão–deformação é a energia absorvida antes da ruptura, aqui ${f(100 * M.E_GAIN)}% maior para o músculo aquecido. O aquecimento também acelera a condução nervosa e o tempo de reação.</p> <p>Outras estratégias de prevenção:</p> <ul> <li><b>Programas estruturados</b>, como o FIFA 11+ (exercícios de corrida, força, pliométricos e de equilíbrio), reduzem as lesões em esportes coletivos quando feitos com regularidade.</li> <li><b>Treino de força e neuromuscular</b>: exercício excêntrico dos isquiotibiais (a flexão nórdica) para distensões; técnica de aterrissagem e de mudança de direção para lesão do LCA.</li> <li><b>Equipamento de proteção</b>: capacetes, protetores bucais, caneleiras, órteses e bandagens, bem ajustados.</li> <li><b>Regras e arbitragem</b>: proibir entradas perigosas, substituições por concussão.</li> <li><b>Controle da carga</b>, na próxima página.</li> </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "Músculo frio e aquecido esticados até a ruptura",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Controle da carga: a razão de carga aguda:crônica", sub: "como aumentos súbitos da carga de treino elevam o risco de lesão",
    body: `
      <p class="lede">Atletas que treinam duro e de forma constante se lesionam menos, não mais. O problema vem de uma carga de treino que sobe mais rápido do que o corpo conseguiu se adaptar.</p> <p>Os treinadores quantificam a carga interna com a <b>PSE da sessão</b>: a nota de percepção subjetiva de esforço do atleta (0–10) vezes os minutos da sessão. Uma ${SESSION_TEXT}.</p> <p>A <b>razão de carga aguda:crônica (ACWR)</b> compara a carga desta semana (aguda) com a carga semanal média das últimas quatro semanas (crônica, aquilo para o que o atleta está preparado):</p> <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div> <p>Razões de cerca de ${M.ZONE.lo}–${M.ZONE.hi} foram associadas ao menor risco (o "ponto ideal"); acima de cerca de ${M.ZONE.danger}, o risco sobe bruscamente. No diário hipotético da figura, a semana ${M.SPIKE_WEEK + 1} salta para ${f(M.WEEKS[M.SPIKE_WEEK])} UA:</p> <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div> ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["carga (UA)", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])} <p>Uma razão de ${f(M.SPIKE_ACWR, 2)} coloca o atleta na zona de perigo. A solução é aumentar a carga aos poucos (uma regra prática comum é no máximo cerca de 10% por semana) e manter a carga crônica alta, o que protege. A ACWR é uma ferramenta de monitoramento, não um preditor preciso: os pesquisadores ainda debatem a melhor forma de calculá-la.</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "Razão entre carga aguda e crônica",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Primeiros socorros: do PRICE ao POLICE", sub: "os primeiros dias e as fases da cicatrização",
    body: `
      <p class="lede">O que se faz nos primeiros minutos e dias depois de uma lesão de tecido mole limita o dano e prepara o reparo.</p> <p>O protocolo tradicional era o <b>PRICE</b>: ${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}. Ele foi em grande parte substituído pelo <b>POLICE</b>: ${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}.</p> <ul> <li><b>Proteção</b>: parar de jogar, proteger a região (muletas, uma órtese) no primeiro dia ou nos primeiros dias.</li> <li>A <b>carga ideal</b> substitui o repouso: movimento e carga precoces, suaves e sem dor orientam o novo colágeno e evitam rigidez e perda de músculo. O repouso completo atrasa a cicatrização.</li> <li><b>Gelo</b>: ${M.ICE.min[0]}–${M.ICE.min[1]} minutos a cada ${M.ICE.every} horas, aproximadamente, através de um pano, alivia a dor.</li> <li>A <b>compressão</b> e a <b>elevação</b> limitam o inchaço.</li> </ul> <p>O tecido mole cicatriza em três fases que se sobrepõem, mostradas em escala logarítmica de tempo na figura:</p> ${tbl(['phase', 'roughly', "o que acontece"], M.PHASES.map(p => [p.name, `dia ${p.from || '0'} a ${p.to >= 365 ? "um ano ou mais" : `day ${p.to}`}`, p.is]))} <p>O tratamento segue as fases: proteger durante a inflamação, aumentar a carga progressivamente durante o reparo e acrescentar força, velocidade e estresse específico do esporte durante a remodelação, para que a cicatriz se alinhe às linhas de tensão.</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "As fases da cicatrização",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Reabilitação e volta ao jogo", sub: "estágios superados por critérios, não pelo calendário",
    body: `
      <p class="lede">A reabilitação devolve ao atleta lesionado a função completa e diminui a chance de a lesão voltar. É uma sequência de estágios, cada um iniciado só quando o anterior está completo.</p> ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))} <p>A reabilitação moderna é <b>baseada em critérios</b>: o atleta avança ao cumprir metas (amplitude de movimento completa, sem inchaço, força a menos de 10% do outro lado, conclusão de exercícios específicos do esporte), e não quando passa um número de semanas. A prontidão psicológica também conta: o medo de se lesionar de novo reduz o desempenho e aumenta o risco.</p> <p>Um teste comum de retorno ao jogo depois de uma lesão no joelho é o <b>índice de simetria do membro</b> em testes de salto unipodal. Um atleta hipotético salta ${M.HOP.injured} m com a perna lesionada e ${M.HOP.healthy} m com a saudável:</p> <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div> <p>Pelo menos ${M.LSI_MIN}% é um limite usual, então esse atleta passa nesse critério. A decisão final de voltar a jogar é compartilhada entre a equipe médica, o treinador e o atleta, pesando o risco do esporte e a fase da temporada.</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "Etapas da reabilitação",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["pode ser modificado", ['previous', 'age'].includes(r.key) ? 'no' : "sim, pelo menos em parte"]] });
const frac = x => ({ text: `fratura ${x.name}: ${x.is}.`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `dia ${p.from} a ${p.to}`], ["atividade agora", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `Estágio ${i + 1}, ${st.name.toLowerCase()}: ${st.is}.`, facts: () => [["superada", i === M.STAGES.length - 1 ? `ISM do salto ≥ ${M.LSI_MIN}%` : "cumprindo seus critérios"]] });
export const PLATES = {
  athlete: { text: "O atleta: os fatores intrínsecos fazem parte dele.", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "Lesão aguda: uma carga acima da capacidade.", facts: () => [['load', `${M.SPIKE} × a capacidade`]] },
  overuse: { text: "Sobrecarga: cada carga abaixo da capacidade, mas a capacidade se desgasta sem recuperação suficiente.", facts: () => [["carga diária", `${M.REP.load} × a capacidade inicial`], ["perda líquida por dia", f(M.REP.damage - M.REP.repair, 3)], ["lesionado no dia", M.N_FAIL]] },
  sprain: { text: "Uma entorse: fibras do ligamento esticadas ou rompidas.", facts: s => [["grau agora", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "Uma distensão: fibras do músculo ou do tendão esticadas ou rompidas.", facts: s => [["grau agora", grade(s).g]] },
  contusion: { text: "Uma contusão: uma pancada esmaga o músculo; o sangramento se espalha.", facts: () => [["também chamado", "um hematoma; uma \"pancada na coxa\""]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "O fêmur e seus côndilos; a patela na frente.", facts: () => [['joint', "o joelho, uma dobradiça modificada"]] },
  tibia: { text: "A tíbia, puxada para a frente como em um teste de Lachman.", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm (ilustrativo)`]] },
  acl: { text: "O LCA: da parte de trás do fêmur à parte da frente da tíbia. Ele impede que a tíbia deslize para a frente.", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["ruptura sugerida por", `≥ ${M.SIDE_DIFF} mm entre os lados`]] },
  pcl: { text: "O LCP: impede que a tíbia deslize para trás.", facts: () => [['crosses', "o LCA, formando um X"]] },
  pull: { text: "A tração para a frente sobre a tíbia.", facts: () => [['test', "Lachman"]] },
  body: { text: "Pescoço e ombros: uma pancada no corpo também pode sacudir a cabeça.", facts: () => [['rule', "na dúvida, tire o atleta de jogo"]] },
  skull: { text: "O crânio muda de velocidade primeiro.", facts: () => [['inside', "líquido cerebrospinal"]] },
  brain: { text: "O cérebro se atrasa e depois bate no crânio: golpe, depois contragolpe.", facts: () => [['return', `${M.RTS.length} etapas graduais, ≥ ${M.STEP_H} h cada`]] },
  ball: { text: "O golpe.", facts: () => [["poderia ser", "uma bola, um cotovelo, o chão"]] },
  cold: { text: "Uma unidade músculo-tendão fria: mais rígida, falha com um alongamento menor.", facts: () => [["falha em", `${f(100 * M.CURVES.cold.fail)}% de alongamento`], ["energia absorvida", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "Uma unidade músculo-tendão aquecida: estica mais e absorve mais energia antes de falhar.", facts: () => [["falha em", `${f(100 * M.CURVES.warm.fail)}% de alongamento`], ["energia absorvida", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "Carga semanal: a soma da PSE da sessão × minutos (diário hipotético).", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "Carga crônica: a média móvel de quatro semanas.", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "O ponto ideal e a linha de perigo.", facts: () => [["ponto ideal", `${M.ZONE.lo}–${M.ZONE.hi}`], ["perigo acima de", M.ZONE.danger]] },
  ratio: { text: "A razão entre carga aguda e crônica.", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "Tempo desde a lesão, em escala logarítmica.", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE: Proteção, carga Ideal (Optimal Loading), Gelo (Ice), Compressão, Elevação.", facts: () => [['replaced', "PRICE (o repouso virou carga ideal)"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "Critérios: o atleta avança quando consegue fazer o que a próxima etapa exige.", facts: () => [['example', `ISM do salto ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "O atleta, subindo as etapas.", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
