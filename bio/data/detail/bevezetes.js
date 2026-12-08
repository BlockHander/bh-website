// Main slide-level detail layer entry for module `bevezetes`
import { LESSON_DETAIL } from "./bevezetes-lessons.js";
import { QUESTION_DETAIL_1 } from "./bevezetes-questions-1.js";
import { QUESTION_DETAIL_2 } from "./bevezetes-questions-2.js";
import { TASK_DETAIL } from "./bevezetes-tasks.js";

export { LESSON_DETAIL, TASK_DETAIL };
export const QUESTION_DETAIL = {
  ...QUESTION_DETAIL_1,
  ...QUESTION_DETAIL_2,
};
