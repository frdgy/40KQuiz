import { QUESTIONS, ROLES } from './data.js';

const DIRECT = 2;
const KIN = 1;

/** Points per role. `answers` holds one option index per question. */
export function score(answers) {
  const points = Object.fromEntries(Object.keys(ROLES).map((id) => [id, 0]));
  answers.forEach((choice, q) => {
    const { role } = QUESTIONS[q].answers[choice];
    points[role] += DIRECT;
    points[ROLES[role].kin] += KIN;
  });
  return points;
}

/**
 * The role for a complete set of answers. The same answers always give the
 * same role. Ties go to whichever tied role was chosen most recently.
 */
export function assign(answers) {
  if (!isComplete(answers)) throw new Error('assign() needs one valid answer per question');
  const points = score(answers);
  const best = Math.max(...Object.values(points));
  for (let q = answers.length - 1; q >= 0; q--) {
    const { role } = QUESTIONS[q].answers[answers[q]];
    if (points[role] === best) return role;
  }
  // Unreachable while kinships are mutual pairs: a role fed only by its kin
  // always scores less than that kin.
  throw new Error('no chosen role holds the top score');
}

/** True if `answers` is a valid run of answers from question one onward. */
export function isValid(answers) {
  return Array.isArray(answers)
    && answers.length <= QUESTIONS.length
    && answers.every((c, q) => Number.isInteger(c) && c >= 0 && c < QUESTIONS[q].answers.length);
}

export function isComplete(answers) {
  return isValid(answers) && answers.length === QUESTIONS.length;
}
