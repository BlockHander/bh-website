// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; diagnostic rules are DSM-5-TR's, in paraphrase.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const srrs = tbl(['life event', 'life-change units'], M.SRRS.map(e => [e.ev, e.lcu]));
const via = tbl(['virtue', 'strengths'], M.VIRTUES.map(v => [v.name, v.strengths.join(', ')]));
const cats = tbl(['DSM-5-TR chapter', 'examples'], M.CATS.map(c => [c.name, c.ex]));
const pds = tbl(['cluster', 'disorder', 'core pattern'], M.CLUSTERS.flatMap(c => c.pds.map(([n, t], j) => [j ? '' : `${c.key}: ${c.kind}`, n, t])));
const crossAt = M.DIATH.map(d => Math.max(M.THRESH - d, 0));
const [rb, rc, rg] = M.TRAJ;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Mental and physical health', sub: 'stress, well-being, disorders and their treatment',
    body: `
      <p class="lede">Mind and body are one system. What we think and feel changes how the body works, and the body’s state changes how we think and feel. This unit follows that link from everyday stress to serious psychological disorders and how they are treated.</p>
      <p>The figure shows the most famous picture of it: Hans Selye’s <b>general adaptation syndrome</b>. A stressor starts and does not stop. The body’s resistance first dips, then rises above normal and holds, and finally, if the stressor goes on long enough, runs down below where it started.</p>
      <p>This chapter covers, in order: <b>health psychology</b> and stress (5.1), <b>positive psychology</b> (5.2), how psychologists <b>explain and classify</b> disorders (5.3), the main <b>categories of disorder</b> in the DSM-5-TR (5.4), and the <b>treatments</b>, psychological and biomedical (5.5).</p>
      <p>The AP exam gives this unit 15–25% of its weight. Expect scenarios: a person’s symptoms to match to a disorder, a coping strategy to name, a study of a treatment to judge, a stage of the stress response to identify.</p>`,
    cam: { target: [ST.gas - 0.8, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'gascurve', look: {}, scene: 'gas',
    fig: 'The general adaptation syndrome',
  },
  {
    kicker: '5.1', title: 'Stress and stressors', sub: 'health psychology, appraisal, and three kinds of stressor',
    body: `
      <p class="lede"><b>Health psychology</b> studies how psychological, behavioral and social factors affect physical health and illness. Its central topic is <b>stress</b>: the process by which we appraise and respond to events, called <b>stressors</b>, that we see as threatening or challenging.</p>
      <p><b>Appraisal</b> matters as much as the event (Richard Lazarus). The same exam can be a threat to one student and a challenge to another. Stress that motivates and feels like a challenge is <b>eustress</b> (Selye’s term); stress that harms is <b>distress</b>.</p>
      <p>Stressors come in three kinds, as in the figure:</p>
      <ul>
        <li><b>Catastrophes</b>: large-scale, unpredictable events that many people share, such as earthquakes, hurricanes and wars.</li>
        <li><b>Significant life changes</b>: a death in the family, a divorce, a move, a new job. Even happy changes demand adjustment. Holmes and Rahe’s <b>Social Readjustment Rating Scale</b> (1967) gives each of ${M.SRRS_N} events a number of life-change units:</li>
      </ul>
      ${srrs}
      <ul>
        <li><b>Daily hassles</b>: traffic, a lost phone, an argument. Each is small, but they add up and can harm health as much as larger events.</li>
      </ul>
      <p>Choices can be stressors too: an <b>approach–approach</b> conflict (two good options), an <b>avoidance–avoidance</b> conflict (two bad ones), and an <b>approach–avoidance</b> conflict (one option with good and bad sides).</p>
      <p><b>Adverse childhood experiences (ACEs)</b>, such as abuse, neglect, or a household member’s mental illness, substance use or incarceration, are stressors with long reach. The CDC–Kaiser Permanente ACE study (Felitti and colleagues, 1998) found a dose–response pattern: the more kinds of adversity adults reported from childhood, the higher their later risk of physical and mental illness.</p>`,
    cam: { target: [ST.stressors, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'lifechanges', look: {}, scene: 'stressors',
    fig: 'Three kinds of stressor',
  },
  {
    kicker: '5.1', title: 'The body under stress', sub: 'fight or flight, and the general adaptation syndrome',
    body: `
      <p class="lede">The stress response is built for short emergencies. Walter Cannon called it <b>fight or flight</b>; today it is often called <b>fight, flight or freeze</b>.</p>
      <p>Two systems carry it. The <b>sympathetic nervous system</b> signals the adrenal glands’ inner part (the medulla) to release epinephrine and norepinephrine: heart rate, breathing and blood sugar rise within seconds. More slowly, the <b>hypothalamus</b> signals the <b>pituitary</b>, which signals the adrenal glands’ outer part (the cortex) to release <b>cortisol</b>: the HPA axis.</p>
      <p>Hans Selye found the same pattern of response to many different stressors and named it the <b>general adaptation syndrome</b> (GAS). The figure is an illustrative shape of its three stages:</p>
      <ul>${M.PHASES.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}</ul>
      <p>Mobilizing for an emergency is adaptive; staying mobilized is not. Prolonged stress suppresses the immune system, which is why stressed people catch more colds and heal more slowly. The field that studies these links among mind, nervous system and immune system is <b>psychoneuroimmunology</b>. Chronic stress is also linked to heart disease, high blood pressure (hypertension) and headaches.</p>`,
    cam: { target: [ST.gas - 0.6, 3.0, 0], az: 6, el: 6, dist: 40 }, lit: 'phases', look: {}, scene: 'gas',
    fig: 'Alarm, resistance, exhaustion',
  },
  {
    kicker: '5.1', title: 'Coping with stress', sub: 'problem-focused, emotion-focused, and tend and befriend',
    body: `
      <p class="lede"><b>Coping</b> is how we reduce stress with emotional, cognitive or behavioral methods. Richard Lazarus and Susan Folkman (1984) divided it in two.</p>
      <ul>
        <li><b>Problem-focused coping</b> attacks the stressor directly: making a study plan, asking a teacher for help, leaving a bad job. It works best when the situation can be changed, and people with a sense of <b>control</b> use it more. In the figure the stressor itself shrinks.</li>
        <li><b>Emotion-focused coping</b> changes the reaction instead: reappraising the situation, exercising, meditating, talking to a friend, or taking medication aimed at reducing the stressful emotional response. It fits stressors that cannot be changed, such as a death. In the figure the stressor stays the same size, but the distress gauge falls. Some forms are unhealthy: denial, or using alcohol to escape.</li>
      </ul>
      <p><b>Tend and befriend</b> (Shelley Taylor and colleagues, 2000) is a second stress response beside fight or flight: protecting offspring (tending) and seeking social support (befriending), seen especially in women and linked to the hormone oxytocin. Social support is one of the strongest buffers against stress; people with close relationships tend to be healthier.</p>
      <p>Other buffers: aerobic exercise, relaxation and meditation, enough sleep, and a feeling of control over events.</p>`,
    cam: { target: [ST.coping, 1.2, 0], az: -6, el: 16, dist: 60 }, lit: 'problem', look: {}, scene: 'coping',
    fig: 'Three ways to cope',
  },
  {
    kicker: '5.2', title: 'Positive psychology', sub: 'well-being, gratitude and character strengths',
    body: `
      <p class="lede">For most of its history psychology studied what goes wrong. <b>Positive psychology</b>, launched by Martin Seligman and Mihaly Csikszentmihalyi (2000), studies what helps people and communities flourish.</p>
      <p>It has three pillars: <b>positive subjective experience</b> (well-being, contentment, hope), <b>positive individual traits</b> (character strengths and virtues), and <b>positive institutions</b> (families, schools and communities that foster them).</p>
      <p><b>Subjective well-being</b> is a person’s own judgment of their happiness and life satisfaction. Simple practices raise it: <b>gratitude</b> (noting what one is thankful for, writing a thank-you letter), acts of kindness, and savoring good moments.</p>
      <p>Christopher Peterson and Seligman (2004) classified ${M.N_STRENGTHS} <b>character strengths</b> under ${M.VIRTUES.length} <b>virtues</b> valued across cultures. The figure stacks them; gratitude is one of the strengths of transcendence. People who exercise their <b>signature strengths</b>, the ones most characteristic of them, report more happiness and subjective well-being.</p>
      ${via}
      <p>Positive psychology does not deny suffering; it adds the study of strengths to the study of problems.</p>`,
    cam: { target: [ST.strengths + 0.4, 2.4, 0], az: -8, el: 12, dist: 54 }, lit: 'strength', look: {}, scene: 'strengths',
    fig: 'Six virtues, twenty-four strengths',
  },
  {
    kicker: '5.2', title: 'Resilience and posttraumatic growth', sub: 'what happens after adversity',
    body: `
      <p class="lede">After a loss or a trauma, most people do not break down. <b>Resilience</b> is the ability to cope with and recover from stress and adversity.</p>
      <p>The figure shows three illustrative courses of everyday functioning after an adverse event:</p>
      <ul>
        <li><b>${rb.name}</b> (red): a brief dip, then stable functioning. Studies of bereavement and trauma, notably George Bonanno’s, find it is the most common pattern.</li>
        <li><b>${rc.name}</b>: a deep drop, then a slow return to where the person began.</li>
        <li><b>${rg.name}</b> (blue): after the struggle, functioning ends up above where it started. Richard Tedeschi and Lawrence Calhoun named it: positive change that comes from struggling with a highly challenging life crisis, such as a deeper appreciation of life, closer relationships, a sense of personal strength, new possibilities, or spiritual change.</li>
      </ul>
      <p>Resilience is ordinary, not a rare gift. It is built from things the earlier pages named: social support, a sense of control, optimism, problem-focused coping where change is possible, and character strengths such as hope and perseverance.</p>`,
    cam: { target: [ST.bounce - 0.6, 3.0, 0], az: -6, el: 6, dist: 44 }, lit: 'resilience', look: {}, scene: 'bounce',
    fig: 'Bending, not breaking',
  },
  {
    kicker: '5.3', title: 'What is a psychological disorder?', sub: 'deviant, distressing, dysfunctional; the DSM-5-TR',
    body: `
      <p class="lede">A <b>psychological disorder</b> is a syndrome marked by a clinically significant disturbance in a person’s thoughts, emotions or behavior.</p>
      <p>Three questions help decide whether behavior is disordered:</p>
      <ul>
        <li><b>Deviant</b>: does it differ from the norms of the person’s culture? Norms vary across cultures and over time, so deviance alone is not enough.</li>
        <li><b>Distressing</b>: does it cause the person (or others) significant distress?</li>
        <li><b>Dysfunctional</b> (maladaptive): does it interfere with daily life, such as work, school or relationships?</li>
      </ul>
      <p>In the United States, clinicians diagnose with the <b>${M.DSM.ed}</b> (the <i>Diagnostic and Statistical Manual of Mental Disorders</i>, fifth edition, text revision), published by the ${M.DSM.by} in ${M.DSM.year}. It describes each disorder by its symptoms and their duration; for most disorders it does not name causes. Diagnosing requires specialized training and evidence-based diagnostic tools, and both manuals are updated regularly as research and practice advance. Internationally, the ${M.DSM.icdBy}’s <b>${M.DSM.icd}</b> plays the same role. A diagnosis is useful only if it is <b>reliable</b> (clinicians agree) and <b>valid</b> (it predicts the course and the treatment that helps).</p>
      <p>The figure shelves the ten chapters of the manual this unit covers:</p>
      ${cats}
      <p>Labels help clinicians communicate, plan treatment and do research. They can also stigmatize, and shape how others see a person; whether a diagnosis helps or harms depends on the disorder, the person, and cultural norms, stigma, racism, sexism, ageism and discrimination. Use person-first language: a person <i>with</i> schizophrenia, not ‘a schizophrenic’.</p>`,
    cam: { target: [ST.shelf, 2.4, 0], az: -10, el: 12, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: 'The manual’s categories',
  },
  {
    kicker: '5.3', title: 'Explaining disorders', sub: 'perspectives, the biopsychosocial model, diathesis–stress',
    body: `
      <p class="lede">Each of psychology’s perspectives offers its own explanation of disorder, and its own place to intervene.</p>
      ${tbl(['perspective', 'a disorder comes from'], [
        ['Biological', 'genes, brain structure, neurotransmitters, hormones'],
        ['Psychodynamic', 'unconscious conflicts, often from childhood'],
        ['Behavioral', 'learning: conditioning and reinforcement'],
        ['Cognitive', 'maladaptive thoughts and beliefs'],
        ['Humanistic', 'blocked growth: a lack of social support, being unable to fulfill one’s potential, incongruence between self and experience'],
        ['Evolutionary', 'behaviors and mental processes that reduce the chance of survival'],
        ['Sociocultural', 'culture, poverty, family, discrimination'],
      ])}
      <p>Today’s view combines them. Most psychologists take an <b>eclectic</b> approach, using more than one perspective to diagnose and treat. The <b>biopsychosocial model</b> holds that biological, psychological and social-cultural factors interact to produce a disorder. The <b>diathesis–stress model</b> describes how: a <b>diathesis</b> (a predisposition, such as genes or early experience) makes a person vulnerable, and a disorder appears when enough <b>stress</b> is added.</p>
      <p>In the figure (hypothetical units), four people bring diatheses of ${M.DIATH.join(', ')}, and the same stress rises for all of them to ${M.STRESS_MAX}. A disorder appears at ${M.THRESH}. The most vulnerable person crosses at a stress of ${crossAt[3]}, the next at ${crossAt[2]}, the next at ${crossAt[1]}; the least vulnerable never crosses, because they would need ${crossAt[0]}.</p>
      <p>This is why identical twins can differ: the same genes, different stress. It is also why the same stress affects people so differently.</p>`,
    cam: { target: [ST.ds, 2.4, 0], az: -10, el: 12, dist: 44 }, lit: 'diathesis', look: {}, scene: 'ds',
    fig: 'Vulnerability plus stress',
  },
  {
    kicker: '5.4', title: 'Neurodevelopmental and schizophrenia spectrum disorders', sub: 'ADHD, autism spectrum disorder, schizophrenia',
    body: `
      <p class="lede"><b>Neurodevelopmental disorders</b> begin in childhood, as the brain develops.</p>
      <ul>
        <li><b>Attention-deficit/hyperactivity disorder (ADHD)</b>: a persistent pattern of inattention and/or hyperactivity–impulsivity that interferes with functioning, with several symptoms present before age 12 and in more than one setting (home and school, say).</li>
        <li><b>Autism spectrum disorder (ASD)</b>: persistent difficulties in social communication and interaction, together with restricted, repetitive patterns of behavior, interests or activities. ‘Spectrum’: severity and the support needed vary widely.</li>
      </ul>
      <p><b>Schizophrenia</b> is a psychotic disorder: a loss of contact with reality. DSM-5-TR requires two or more of five symptoms for a significant part of a month (at least one of the first three), with signs lasting at least six months:</p>
      <ul>
        <li><b>Positive symptoms</b> (something added): <b>delusions</b> (false beliefs, such as of persecution or grandeur), <b>hallucinations</b> (false perceptions, most often hearing voices), and <b>disorganized speech</b> (word salad).</li>
        <li>Grossly disorganized or <b>catatonic</b> behavior: catatonia can be excitement, purposeless movement (a positive symptom), or stupor, a lack of movement (a negative symptom).</li>
        <li><b>Negative symptoms</b> (something missing): <b>flat affect</b>, reduced speech, loss of motivation.</li>
      </ul>
      <p>Schizophrenia can be acute (sudden, often after stress) or chronic (developing slowly and lasting). Causes are biological and environmental together. Risk rises with genetic relatedness to someone with schizophrenia, and with prenatal exposure to a virus; brain scans of many patients show enlarged fluid-filled ventricles. The <b>dopamine hypothesis</b> links positive symptoms to overactive dopamine signaling: the figure’s synapse, where dopamine (red) crosses to receptors and is taken back up. Drugs that block dopamine receptors reduce positive symptoms.</p>`,
    cam: { target: [ST.synapse - 0.6, 3.4, 0], az: -10, el: 8, dist: 34 }, lit: 'nt', look: { ssri: 0 }, scene: 'synapse',
    fig: 'A dopamine synapse',
  },
  {
    kicker: '5.4', title: 'Depressive and bipolar disorders', sub: 'major depression, persistent depression, bipolar I and II',
    body: `
      <p class="lede">Mood disorders are disturbances of emotion that last. The figure shows illustrative courses over two years against a typical range (blue).</p>
      <ul>
        <li><b>Major depressive disorder</b>: five or more of nine symptoms for at least two weeks, nearly every day, including depressed mood or loss of interest or pleasure (anhedonia). Others: changes in sleep, appetite or weight; fatigue; feelings of worthlessness or guilt; trouble concentrating; thoughts of death or suicide.</li>
        <li><b>Persistent depressive disorder</b>: a depressed mood most of the day, more days than not, for at least two years (one year in children and adolescents). Milder, but longer.</li>
        <li><b>Bipolar I disorder</b>: at least one <b>manic episode</b>, a week or more of abnormally elevated or irritable mood and energy, with grandiosity, little need for sleep, racing thoughts, pressured speech and risky behavior. Most people with it also have depressive episodes.</li>
        <li><b>Bipolar II disorder</b>: at least one <b>hypomanic</b> episode (milder, at least four days) and at least one major depressive episode, but never a full manic episode.</li>
      </ul>
      <p>Explanations: <b>biological</b> (genetic risk, which is especially strong for bipolar disorder; low activity of serotonin and norepinephrine in depression); <b>cognitive</b> (Seligman’s <b>learned helplessness</b>, a <b>pessimistic explanatory style</b> that blames bad events on stable, global, internal causes, and <b>rumination</b>); <b>social</b> (loss and stress, a diathesis meeting stress).</p>
      <p>Depression raises the risk of suicide. In the United States, anyone can call or text <b>988</b>, the Suicide &amp; Crisis Lifeline.</p>`,
    cam: { target: [ST.mood + 0.4, 3.9, 0], az: -6, el: 6, dist: 44 }, lit: 'mdd', look: {}, scene: 'mood',
    fig: 'Episodes against the typical range',
  },
  {
    kicker: '5.4', title: 'Anxiety and obsessive-compulsive disorders', sub: 'fear that outlasts its use, and why avoidance keeps it',
    body: `
      <p class="lede">Anxiety is useful in danger. In an anxiety disorder it is excessive, persistent and out of proportion to the actual threat.</p>
      <ul>
        <li><b>Specific phobia</b>: intense, irrational fear of a particular object or situation (heights, spiders, flying), usually lasting six months or more.</li>
        <li><b>Social anxiety disorder</b>: intense fear of social situations in which one might be watched and judged. In Japan, <b>taijin kyofusho</b> is a culture-bound form: fear that others judge one’s body as undesirable, offensive or unpleasing.</li>
        <li><b>Panic disorder</b>: recurrent unexpected <b>panic attacks</b> (surges of intense fear that peak within minutes: pounding heart, shortness of breath, a sense of doom), followed by a month or more of worry about more attacks. Panic can take culture-bound forms, such as <b>ataque de nervios</b>, experienced mainly by people of Caribbean or Iberian descent.</li>
        <li><b>Agoraphobia</b>: fear and avoidance of situations where escape might be difficult or help unavailable, such as crowds or public transportation.</li>
        <li><b>Generalized anxiety disorder (GAD)</b>: excessive, hard-to-control worry about many things, more days than not, for at least six months.</li>
      </ul>
      <p><b>Obsessive-compulsive disorder (OCD)</b> now has its own chapter: <b>obsessions</b> (unwanted, intrusive thoughts, such as of contamination) and/or <b>compulsions</b> (repeated behaviors or mental acts, such as hand washing or checking, done to reduce the anxiety), taking much time or causing distress. Related disorders include <b>hoarding disorder</b> and body dysmorphic disorder.</p>
      <p>The <b>learning</b> explanation fits the figure (hypothetical ratings). Fear can be acquired by classical conditioning; escape then maintains it. Leaving the feared situation brings quick relief (red): <b>negative reinforcement</b>, which makes avoidance more likely next time, so the person never learns the fear would have faded. Staying (blue) shows that it does. Biology adds a predisposition: an overreactive amygdala, and a genetic risk.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: -6, el: 6, dist: 42 }, lit: 'escape', look: { expo: 0 }, scene: 'anxiety',
    fig: 'Escape keeps the fear',
  },
  {
    kicker: '5.4', title: 'Trauma, dissociative and eating disorders', sub: 'PTSD, dissociative identity disorder, anorexia and bulimia',
    body: `
      <p class="lede">Three more chapters of the manual: disorders that follow trauma, disorders of memory and identity, and disorders of eating.</p>
      <p><b>Trauma- and stressor-related disorders.</b> <b>Posttraumatic stress disorder (PTSD)</b> follows exposure to actual or threatened death, serious injury or sexual violence. For more than a month: <b>intrusion</b> (flashbacks, nightmares), <b>avoidance</b> of reminders, <b>negative changes in thoughts and mood</b>, and <b>changes in arousal and reactivity</b> (hypervigilance, an exaggerated startle response, insomnia, irritability or hostility), often with emotional detachment. Symptoms lasting from three days to a month are <b>acute stress disorder</b>. DSM-5-TR added <b>prolonged grief disorder</b> to this chapter.</p>
      <p><b>Dissociative disorders</b> disrupt the normally integrated functions of consciousness, memory and identity.</p>
      <ul>
        <li><b>Dissociative amnesia</b>: inability to recall important personal information, usually about a trauma, beyond ordinary forgetting; sometimes with <b>dissociative fugue</b>, sudden travel away from home with loss of identity.</li>
        <li><b>Dissociative identity disorder (DID)</b>, formerly multiple personality disorder: two or more distinct personality states, with recurrent gaps in memory. It is rare, often linked to severe childhood trauma, and its diagnosis is debated.</li>
      </ul>
      <p><b>Feeding and eating disorders.</b></p>
      <ul>
        <li><b>Anorexia nervosa</b>: restricting food to a significantly low body weight, with an intense fear of gaining weight and a distorted body image. It has the highest death rate of these disorders.</li>
        <li><b>Bulimia nervosa</b>: repeated <b>binge eating</b> followed by compensatory behavior (vomiting, laxatives, fasting, excessive exercise), at least once a week for three months.</li>
        <li><b>Binge-eating disorder</b>: repeated binges with distress, at least once a week for three months, <i>without</i> regular compensatory behavior.</li>
      </ul>`,
    cam: { target: [ST.shelf, 2.6, 0], az: 12, el: 10, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: 'Trauma, dissociation, eating',
  },
  {
    kicker: '5.4', title: 'Personality disorders', sub: 'ten enduring patterns, in three clusters',
    body: `
      <p class="lede">A <b>personality disorder</b> is an enduring, inflexible pattern of thinking, feeling and relating to others that deviates from cultural expectations, begins by adolescence or early adulthood, and causes distress or impairment.</p>
      <p>DSM-5-TR groups its ${M.PDS.length} personality disorders in ${M.CLUSTERS.length} clusters. The figure lights each in turn:</p>
      ${pds}
      <p>Two get the most attention. <b>Antisocial personality disorder</b> is diagnosed only at 18 or older, with evidence of conduct disorder before 15: a lasting disregard for others’ rights, deceit, impulsivity, aggression and a lack of remorse. Studies of people with antisocial traits link them to low arousal (less fear in response to threats) and reduced activity in the frontal lobes, which help control impulses.</p>
      <p><b>Borderline personality disorder</b>: instability of relationships, self-image and emotions, intense fear of abandonment, impulsivity, and often self-harm. Dialectical behavior therapy was developed to treat it (page 5.5).</p>`,
    cam: { target: [ST.clusters, 2.4, 0], az: -8, el: 12, dist: 52 }, lit: 'clusterB', look: {}, scene: 'clusters',
    fig: 'Odd, dramatic, anxious',
  },
  {
    kicker: '5.5', title: 'Insight therapies', sub: 'psychodynamic and humanistic therapy',
    body: `
      <p class="lede"><b>Psychotherapy</b> treats disorders with psychological techniques: a trained therapist and a client, talking. <b>Insight therapies</b> aim to improve functioning by increasing the client’s awareness of underlying motives and feelings.</p>
      <p><b>Psychodynamic therapy</b>, descended from Sigmund Freud’s <b>psychoanalysis</b>, works to bring unconscious conflicts into awareness:</p>
      <ul>
        <li><b>Free association</b>: the client says whatever comes to mind, however trivial or embarrassing.</li>
        <li><b>Resistance</b>: blocking anxiety-laden material (changing the subject, forgetting an appointment), which the therapist notes.</li>
        <li><b>Interpretation</b>: the therapist suggests the meaning of dreams, resistances and other behavior.</li>
        <li><b>Transference</b>: the client directs feelings from other relationships, such as with a parent, onto the therapist.</li>
      </ul>
      <p>Modern psychodynamic therapy is briefer and face to face, focused on current relationships and recurring patterns.</p>
      <p><b>Humanistic therapy</b> aims at growth and self-acceptance. Carl Rogers’ <b>person-centered</b> (client-centered) therapy is <b>nondirective</b>: the client leads, and the therapist provides three conditions:</p>
      <ul>
        <li><b>Genuineness</b>: being open and honest, not hiding behind a professional front.</li>
        <li><b>Unconditional positive regard</b>: accepting the client without judgment.</li>
        <li><b>Empathy</b>: understanding the client’s feelings from the inside.</li>
      </ul>
      <p>Its method is <b>active listening</b>: echoing, restating and clarifying what the client says, as in the figure, where the client’s words (red) come back as the therapist’s reflection (blue).</p>`,
    cam: { target: [ST.talk, 2.0, 0], az: -8, el: 10, dist: 30 }, lit: 'reflect', look: {}, scene: 'talk',
    fig: 'Active listening',
  },
  {
    kicker: '5.5', title: 'Behavioral therapies', sub: 'exposure, aversive conditioning, token economies',
    body: `
      <p class="lede">Behavioral therapies treat the behavior itself, applying the principles of learning. They do not look for hidden causes.</p>
      <p><b>Classical conditioning techniques</b> replace an unwanted response with a new one (<b>counterconditioning</b>). Mary Cover Jones (1924) eased a boy’s fear of rabbits by bringing a rabbit gradually closer while he ate.</p>
      <ul>
        <li><b>Exposure therapies</b> expose people, in imagination, in virtual reality or in real life (in vivo), to what they fear and avoid. In the figure (hypothetical ratings), staying lets anxiety peak and fall on its own (blue): <b>habituation</b>. Each session starts lower (${M.SESSIONS.join(', then ')}); escaping (red) would have taught nothing.</li>
        <li><b>Systematic desensitization</b> (Joseph Wolpe): the client learns deep relaxation, builds an <b>anxiety hierarchy</b> from least to most feared situations, and climbs it step by step while relaxed. One cannot be relaxed and anxious at once.</li>
        <li><b>Flooding</b>: intense exposure to the feared situation all at once, until the fear subsides.</li>
        <li><b>Aversive conditioning</b> pairs an unwanted behavior with an unpleasant state: a drug that causes nausea when alcohol is drunk, a bitter polish on bitten nails.</li>
      </ul>
      <p><b>Operant conditioning techniques</b> change consequences. In a <b>token economy</b>, desired behavior earns tokens that can be exchanged for privileges or treats; it is used in hospitals, schools and homes. <b>Applied behavior analysis</b> applies the principles of conditioning to mental disorders and developmental disabilities; exposure therapies, aversion therapies and token economies all use it, and it is used to teach skills, for example to children with autism spectrum disorder.</p>
      <p><b>Biofeedback</b> uses conditioning too: a monitor shows the client a body signal, such as heart rate or muscle tension, so they can learn to regulate the sympathetic and parasympathetic activity that feeds anxiety or depression.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: 6, el: 6, dist: 42 }, lit: 'exposure', look: { expo: 1 }, scene: 'anxiety',
    fig: 'Exposure: staying until it falls',
  },
  {
    kicker: '5.5', title: 'Cognitive therapies', sub: 'REBT, cognitive therapy, CBT and DBT',
    body: `
      <p class="lede">Cognitive therapies assume that thoughts shape feelings and behavior, so changing thinking changes how we feel and act.</p>
      <p><b>Rational-emotive behavior therapy (REBT)</b>, from Albert Ellis, is confrontational. Its <b>ABC</b> model: an <b>activating event</b> (A) does not cause the emotional <b>consequence</b> (C) directly; the <b>belief</b> (B) about it does. The therapist vigorously <b>disputes</b> (D) irrational beliefs, often ‘musts’ and ‘shoulds’. The figure gives an illustrative example: after ‘${M.ABC.A}’, the belief ‘${M.ABC.B0}’ leads to ‘${M.ABC.C0}’; disputed and replaced with ‘${M.ABC.B1}’, it leads to ‘${M.ABC.C1}’.</p>
      <p><b>Cognitive therapy</b>, from Aaron Beck, is gentler: therapist and client test negative automatic thoughts against evidence, like scientists, and replace them with more accurate ones (<b>cognitive restructuring</b>). Beck described depression’s <b>cognitive triad</b> (negative views of the self, the world and the future) and <b>cognitive distortions</b>: catastrophizing, overgeneralization, all-or-nothing thinking.</p>
      <p><b>Cognitive-behavioral therapy (CBT)</b> combines both approaches: change self-defeating thinking <i>and</i> practice new behavior, with homework between sessions. It is among the best-supported treatments for depression and anxiety disorders.</p>
      <p><b>Dialectical behavior therapy (DBT)</b>, developed by Marsha Linehan for borderline personality disorder and self-harm, balances acceptance and change. It teaches mindfulness, distress tolerance, emotion regulation and interpersonal skills, in individual and group sessions.</p>`,
    cam: { target: [ST.abc + 0.4, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'abcB', look: {}, scene: 'abc',
    fig: 'Disputing the belief',
  },
  {
    kicker: '5.5', title: 'Biomedical therapies', sub: 'drugs, brain stimulation and psychosurgery',
    body: `
      <p class="lede"><b>Biomedical therapies</b> change the brain’s chemistry or function directly. <b>Psychopharmacology</b>, the study of drug effects on mind and behavior, made drug therapy the most widely used biomedical treatment.</p>
      ${tbl(['class', 'used for', 'how it works'], [
        ['Antipsychotics', 'schizophrenia, psychosis', 'block dopamine receptors'],
        ['Antidepressants (SSRIs)', 'depression, anxiety, OCD', 'block reuptake of serotonin'],
        ['Anti-anxiety (benzodiazepines)', 'anxiety, panic', 'boost the effect of GABA'],
        ['Mood stabilizers (lithium)', 'bipolar disorder', 'even out mood swings'],
        ['Stimulants', 'ADHD', 'increase dopamine and norepinephrine activity'],
      ])}
      <p>In the figure, an <b>SSRI</b> (selective serotonin reuptake inhibitor, such as fluoxetine) blocks the transporters (blue), so serotonin (red) stays longer in the synapse. Antidepressants take weeks to reach full effect.</p>
      <p>Every class has costs. First-generation antipsychotics (chlorpromazine, haloperidol) can cause <b>tardive dyskinesia</b>, involuntary movements of the face and tongue; second-generation (atypical) antipsychotics, such as clozapine and risperidone, carry other risks, such as weight gain. Benzodiazepines can cause dependence. Studies of drugs use <b>double-blind</b>, <b>placebo-controlled</b> designs because expectations alone improve symptoms.</p>
      <p><b>Brain stimulation.</b> <b>Electroconvulsive therapy (ECT)</b> passes a brief current through the anesthetized patient’s brain, causing a controlled seizure; it can help severe depression that has not responded to drugs, at the cost of some memory loss. <b>Repetitive transcranial magnetic stimulation (rTMS)</b> uses magnetic pulses through the scalp, without anesthesia or seizure.</p>
      <p><b>Psychosurgery</b> removes or destroys brain tissue (lesioning). The <b>lobotomy</b>, which cut connections to the frontal lobes, was widely used in the mid-1900s and is now abandoned; surgery is a rare last resort.</p>`,
    cam: { target: [ST.synapse, 3.4, 0], az: 8, el: 8, dist: 34 }, lit: 'ssri', look: { ssri: 1 }, scene: 'synapse',
    fig: 'An SSRI blocks reuptake',
  },
  {
    kicker: '5.5', title: 'Does therapy work?', sub: 'meta-analysis, evidence-based practice, and who it reaches',
    body: `
      <p class="lede">Clients’ and therapists’ impressions can mislead: people often seek therapy at a low point and would improve somewhat anyway (<b>regression toward the mean</b>), and expecting help helps (the <b>placebo effect</b>). Only controlled studies can tell.</p>
      <p>Mary Lee Smith and Gene Glass (${M.SG.year}) combined ${M.SG.studies} controlled studies in a <b>meta-analysis</b>, a statistical summary of many studies’ results. Their average <b>effect size</b> was ${M.SG.d}: the treated group’s mean outcome was ${M.SG.d} standard deviations better than the untreated group’s. In the figure, the treated distribution (red) shifts by that much, and the average treated client is better off than ${M.SG_PCT}% of untreated clients (blue).</p>
      <p>Later research refined it:</p>
      <ul>
        <li><b>Evidence-based practice</b> combines the best research, the clinician’s expertise, and the client’s characteristics, culture and preferences.</li>
        <li>Some therapies fit some disorders best: exposure for phobias and PTSD, CBT for depression and anxiety, DBT for borderline personality disorder.</li>
        <li>Across approaches, a strong <b>therapeutic alliance</b> (trust and shared goals between client and therapist) predicts better outcomes.</li>
        <li>Many therapists are <b>eclectic</b>, combining techniques from several approaches.</li>
        <li><b>Individual therapy</b> is one client with one therapist: private, and fitted to that person. <b>Group therapy</b> treats several clients at once: it costs less per client, and members learn that others share their problems and give each other support and feedback. <b>Family therapy</b> treats the family as a system.</li>
        <li><b>Cultural humility</b>: therapists stay aware of their own cultural assumptions and learn the client’s, because values, ways of expressing distress and expectations of therapy differ.</li>
      </ul>
      <p><b>Ethics.</b> Psychologists who treat clients follow the APA’s ethical principles, including nonmaleficence (do no harm), fidelity, integrity, and respect for people’s rights and dignity.</p>
      <p><b>Where treatment happens.</b> As psychotropic drugs became more widely used and effective, hospitals and asylums <b>deinstitutionalized</b> massive numbers of people in the late 20th century. Treatment is now mostly decentralized, often combining medication and psychotherapy.</p>
      <p><b>Hypnosis</b> has shown effectiveness in treating pain and anxiety. Research does not support using it to retrieve accurate memories or to regress people to an earlier age.</p>`,
    cam: { target: [ST.outcome, 2.6, 0], az: -6, el: 6, dist: 38 }, lit: 'treated', look: {}, scene: 'outcome',
    fig: 'An effect size of 0.68',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gasT = s => M.gasT(M.U(s, 'gas'));
const phaseNow = s => { const p = M.phaseAt(gasT(s)); return p ? p.name : 'before the stressor'; };
const dsSt = s => M.stressAt(M.U(s, 'ds'));
const cat = s => M.CATS[M.catAt(s).k];
const pd = s => M.PDS[M.pdAt(s).k];
const cnt = s => Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS);
export const PLATES = {
  gascurve: { text: 'Resistance to stress through the general adaptation syndrome: an illustrative shape of Selye’s three stages.', facts: s => [['stage', phaseNow(s)], ['resistance', M.gasR(gasT(s)) > M.GAS.normal + 0.05 ? 'above normal' : M.gasR(gasT(s)) < M.GAS.normal - 0.05 ? 'below normal' : 'normal']] },
  normal: { text: 'The level of resistance before the stressor begins.', facts: () => [['above it', 'the resistance stage'], ['below it', 'the alarm dip and exhaustion']] },
  stressor: { text: 'A stressor that begins and continues: Selye exposed animals to cold, injury, toxins and other prolonged stressors.', facts: () => [['response', 'the same three stages, whatever the stressor']] },
  phases: { text: 'The three stages of the general adaptation syndrome.', facts: () => M.PHASES.map(p => [p.name.toLowerCase(), p.text]) },
  stressfloor: { text: 'Three kinds of stressor, from rare and shared to small and daily.', facts: () => [['catastrophes', 'disasters, wars'], ['life changes', 'deaths, divorces, moves'], ['daily hassles', 'everyday annoyances']] },
  stressed: { text: 'One person under each kind of load. How stressful it is depends also on appraisal: threat or challenge.', facts: () => [['appraisal', 'Lazarus']] },
  catastrophe: { text: 'A catastrophe: a large-scale, unpredictable event shared by many, such as an earthquake or a war.', facts: () => [['examples', 'earthquakes, hurricanes, wars']] },
  lifechanges: { text: 'Significant life changes, stacked by their life-change units from Holmes and Rahe’s Social Readjustment Rating Scale. Blue: a positive change, still a stressor.', facts: () => M.LIFE.map(i => [M.SRRS[i].ev.toLowerCase(), `${M.SRRS[i].lcu} units`]) },
  hassles: { text: 'Daily hassles: each small, but they accumulate.', facts: () => [['examples', M.HASSLES.slice(0, 4).join(', ')]] },
  copestress: { text: 'The same stressor in every lane: an exam next week.', facts: s => [['now', M.copeU(M.U(s, 'coping')).act > 0.5 ? 'coping' : 'stress rising']] },
  gauge: { text: 'Distress: how strongly each person reacts (illustrative). Each coping response brings it down.', facts: s => [['level', `${Math.round(100 * M.distress(M.U(s, 'coping')))}% of peak`]] },
  problem: { text: 'Problem-focused coping changes the stressor itself; best when the situation can be controlled.', facts: () => [['example', M.COPE[0].ex]] },
  emotion: { text: 'Emotion-focused coping changes the reaction; best when the stressor cannot be changed.', facts: () => [['example', M.COPE[1].ex]] },
  tend: { text: 'Tend and befriend: protecting others and seeking support (Taylor and colleagues, 2000), linked to oxytocin.', facts: () => [['example', M.COPE[2].ex]] },
  virtues: { text: 'Six virtues valued across cultures, in Peterson and Seligman’s VIA classification (2004).', facts: () => M.VIRTUES.map(v => [v.name.toLowerCase(), `${v.strengths.length} strengths`]) },
  strength: { text: 'Character strengths, each placed under its virtue. Gratitude (blue) is a strength of transcendence.', facts: s => [['placed', `${cnt(s)} of ${M.N_STRENGTHS}`]] },
  adversity: { text: 'An adverse event, and the level of everyday functioning before it.', facts: () => [['examples', 'a loss, an illness, a trauma']] },
  resilience: { text: 'Resilience: a brief dip, then stable functioning. The most common pattern after loss and trauma.', facts: () => [['shape', 'illustrative']] },
  recovery: { text: 'Recovery: a deep drop, then a slow return to the starting level.', facts: () => [['shape', 'illustrative']] },
  growth: { text: 'Posttraumatic growth: positive change after struggling with a crisis (Tedeschi and Calhoun).', facts: () => [['examples', 'appreciation of life, closer relationships, personal strength']] },
  shelf: { text: `The ${M.DSM.ed}, published by the ${M.DSM.by} in ${M.DSM.year}: disorders described by symptoms and duration.`, facts: () => [['international', `${M.DSM.icd} (${M.DSM.icdBy})`]] },
  volumes: { text: 'The ten chapters of the manual this unit covers, pulled out one at a time.', facts: s => [['chapter', cat(s).name], ['examples', cat(s).ex]] },
  dsfloor: { text: 'Four people, the same stress, different vulnerabilities (hypothetical units).', facts: s => [['stress', dsSt(s).toFixed(1)], ['above threshold', `${M.crossed(dsSt(s))} of ${M.DIATH.length}`]] },
  diathesis: { text: 'Diathesis: a predisposition, such as genes or early experience, that makes a disorder more likely under stress.', facts: () => [['diatheses', M.DIATH.join(', ')]] },
  dsstress: { text: 'Stress from the environment, the same for everyone.', facts: s => [['stress', dsSt(s).toFixed(1)], ['maximum', `${M.STRESS_MAX}`]] },
  threshold: { text: 'The threshold: when diathesis plus stress reaches it, a disorder appears.', facts: () => [['threshold', `${M.THRESH}`]] },
  pre: { text: 'The sending neuron’s axon terminal: vesicles release the neurotransmitter; transporters take it back up (reuptake).', facts: () => [['reuptake', 'recycles the neurotransmitter']] },
  post: { text: 'The receiving neuron: neurotransmitter binding to its receptors passes the signal on.', facts: () => [['antipsychotics', 'block dopamine receptors here']] },
  nt: { text: 'Neurotransmitter molecules crossing the synaptic gap.', facts: () => [['schizophrenia page', 'dopamine'], ['biomedical page', 'serotonin']] },
  ssri: { text: 'A selective serotonin reuptake inhibitor blocks the transporters, so serotonin stays longer in the synapse.', facts: () => [['example', 'fluoxetine'], ['used for', 'depression, anxiety, OCD']] },
  mddband: { text: 'The typical range of everyday mood.', facts: () => [['shape', 'illustrative']] },
  mdd: { text: 'Major depressive disorder: episodes of depression lasting two weeks or more.', facts: () => [['criteria', 'five or more of nine symptoms, at least two weeks']] },
  bipband: { text: 'The typical range of everyday mood.', facts: () => [['shape', 'illustrative']] },
  bip: { text: 'Bipolar I disorder: at least one manic episode, usually with depressive episodes too.', facts: () => [['manic episode', 'at least a week'], ['hypomanic (bipolar II)', 'at least four days']] },
  escape: { text: 'Escaping the feared situation: anxiety drops at once, and the relief negatively reinforces avoidance.', facts: () => [['ratings', 'hypothetical']] },
  exposure: { text: 'Exposure: staying until anxiety falls on its own (habituation).', facts: () => [['session 1 peak', `${M.SESSIONS[0]}`]] },
  sessions: { text: 'Later exposure sessions start lower and fall faster.', facts: () => [['peaks', M.SESSIONS.join(', ')]] },
  clusterA: { text: 'Cluster A: odd or eccentric.', facts: () => M.CLUSTERS[0].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterB: { text: 'Cluster B: dramatic, emotional or erratic.', facts: () => M.CLUSTERS[1].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterC: { text: 'Cluster C: anxious or fearful.', facts: () => M.CLUSTERS[2].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  room: { text: 'A therapy session: in person-centered therapy, face to face and led by the client.', facts: () => [['approach', 'nondirective']] },
  client: { text: 'The client, who talks about whatever matters to them.', facts: () => [['leads', 'the session']] },
  therapist: { text: 'The therapist, offering Rogers’ three conditions.', facts: () => [['conditions', 'genuineness, unconditional positive regard, empathy']] },
  words: { text: 'What the client says.', facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  reflect: { text: 'Active listening: the therapist echoes, restates and clarifies, so the client hears their own feelings accepted.', facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  abcA: { text: 'A, the activating event (an illustrative example).', facts: () => [['event', M.ABC.A]] },
  abcB: { text: 'B, the belief about the event: in REBT, the real cause of the emotional consequence.', facts: s => [['now', M.abcU(M.U(s, 'abc')).d < 0.5 ? `irrational: ${M.ABC.B0}` : `rational: ${M.ABC.B1}`]] },
  abcC: { text: 'C, the emotional and behavioral consequence.', facts: s => [['now', M.abcU(M.U(s, 'abc')).e < 0.5 ? M.ABC.C0 : M.ABC.C1]] },
  abclinks: { text: 'In Ellis’s model A does not cause C directly; it works through B.', facts: () => [['model', 'A → B → C']] },
  dispute: { text: 'D, disputing: the therapist challenges the irrational belief until the client replaces it.', facts: () => [['therapy', 'rational-emotive behavior therapy (Ellis)']] },
  untreated: { text: 'Untreated clients in control groups: outcomes spread around their mean.', facts: () => [['mean', '0']] },
  treated: { text: `Treated clients, shifted by Smith and Glass’s average effect size across ${M.SG.studies} studies.`, facts: s => [['shift', `${M.shiftAt(M.U(s, 'outcome')).toFixed(2)} SD`], ['at full shift', `${M.SG.d} SD`]] },
  beaten: { text: 'The untreated clients the average treated client outscores.', facts: s => [['share', `${Math.round(100 * M.cdf(M.shiftAt(M.U(s, 'outcome'))))}%`], ['at full shift', `${M.SG_PCT}%`]] },
};
