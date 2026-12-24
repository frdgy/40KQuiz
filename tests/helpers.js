import { QUESTIONS } from '../js/data.js';

/** Answers spread over as many roles as possible: always take the least-used role on offer. */
export function variedAnswers() {
  const used = {};
  return QUESTIONS.map(({ answers }) => {
    const uses = answers.map((x) => used[x.role] ?? 0);
    const pick = uses.indexOf(Math.min(...uses));
    used[answers[pick].role] = uses[pick] + 1;
    return pick;
  });
}
