// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Me and my school', sub: 'groups, rules and taking turns',
    body: `
      <p class="lede">You are one person. You are also part of a class.</p>
      <p>This class has ${M.KIDS0} children and one teacher. The red child is <b>me</b>.</p>
      <p>When I want to talk, I raise my hand.</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: 'My classroom',
  },
  {
    kicker: '1.1', title: 'I belong to groups', sub: 'from me to my community',
    body: `
      <p class="lede">A <b>group</b> is some people who are together.</p>
      <p>I am in many groups. Each one is bigger than the last.</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>Everyone in a group helps it, not just the leader.</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: 'Me, and the groups around me',
  },
  {
    kicker: '1.2', title: 'Why we have rules', sub: 'rules keep us safe and fair',
    body: `
      <p class="lede">A <b>rule</b> tells us what to do.</p>
      <p>Rules keep us <b>safe</b>. Rules help things be <b>fair</b>.</p>
      <p>Here the rule is: walk in a line, one at a time. Then nobody gets pushed at the door.</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: 'One at a time',
  },
  {
    kicker: '1.3', title: 'Rules in many places', sub: 'at school, at home, on the street',
    body: `
      <p class="lede">There are rules in many places, not just at school.</p>
      <ul class="rules">
        <li><b>At home:</b> put your toys away.</li>
        <li><b>At the park:</b> take turns on the slide.</li>
        <li><b>On the street:</b> cars stop at a stop sign. People cross at the crosswalk.</li>
      </ul>
      <p>Rules for a whole town or country are called <b>laws</b>.</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: 'Stop, then cross',
  },
  {
    kicker: '1.4', title: 'People in charge', sub: 'leaders help us follow rules',
    body: `
      <p class="lede">Some people are <b>in charge</b>. They have a job to do.</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li>The <b>${who}</b> is in charge of ${where}. The ${who} ${job}.</li>`).join('')}</ul>
      <p>We listen to them. They help keep us safe.</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: 'Who is in charge, and where',
  },
  {
    kicker: '1.5', title: 'Taking turns to talk', sub: 'listen, then share',
    body: `
      <p class="lede">In a group, we take <b>turns</b> to talk.</p>
      <p>One child holds the talking stick and talks. Everyone else listens. Then the stick goes to the next child.</p>
      <p>Friends may think different things. That is OK. We listen and are kind.</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: 'Around the circle',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: 'A classroom is a place to learn together.', facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: 'Everyone in the class.', facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: 'One child: me. I raise my hand to talk.', facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: 'The teacher helps the class learn.', facts: () => [['in charge of', 'the class']] },
  me1: { text: 'The smallest group is just me.', facts: () => [['people', '1']] },
  family1: { text: 'My family: the people I live with.', facts: () => [['group', 'family']] },
  class1: { text: 'My class: my classmates and my teacher.', facts: () => [['group', 'class']] },
  school1: { text: 'My school: all the classes together.', facts: () => [['group', 'school']] },
  town1: { text: 'My community: the people who live and work near me.', facts: () => [['group', 'community']] },
  door2: { text: 'Only one child fits through at a time.', facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: 'The rule: walk in a line, one at a time.', facts: s => [['in line', `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: 'A crosswalk shows where to cross.', facts: () => [['cross at', 'the crosswalk']] },
  stop3: { text: 'A stop sign is a rule for drivers.', facts: () => [['drivers', 'stop']] },
  car3: { text: 'The car stops and waits.', facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: 'Look both ways. Cross when cars stop.', facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [['in charge of', M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [['in charge of', M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? 'up: stop' : 'down']] },
  circle5: { text: 'One talks. The others listen.', facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: 'The talking stick goes around the circle.', facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs
