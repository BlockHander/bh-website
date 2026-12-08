import { LESSON_DETAIL_A } from "./spektroszkopia-lessons-a.js";
import { LESSON_DETAIL_B } from "./spektroszkopia-lessons-b.js";
import { QUESTION_DETAIL_1 } from "./spektroszkopia-q1.js";
import { QUESTION_DETAIL_2 } from "./spektroszkopia-q2.js";
import { TASK_DETAIL as TASKS } from "./spektroszkopia-tasks.js";

export const LESSON_DETAIL = {
  ...LESSON_DETAIL_A,
  ...LESSON_DETAIL_B,
};

export const QUESTION_DETAIL = {
  ...QUESTION_DETAIL_1,
  ...QUESTION_DETAIL_2,
};

export const TASK_DETAIL = TASKS;
