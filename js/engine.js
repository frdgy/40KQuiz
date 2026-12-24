import { QUESTIONS, ROLES } from './data.js';

const DIRECT = 2;
const KIN = 1;

/**
 * Answers that point at this many different roles fit nowhere in particular,
 * and earn the rare role instead. With random answers that is about 1.4% of
 * runs. Raising it to 18 makes it about 0.1%; lowering it to 16 makes it 8%.
 */
export const RARE_BREADTH = 17;
const RARE = Object.keys(ROLES).find((id) => ROLES[id].rare);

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
 * same role. Very varied answers give the rare role. Otherwise the highest
 * score wins, and ties go to whichever tied role was chosen most recently.
 */
export function assign(answers) {
  if (!isComplete(answers)) throw new Error('assign() needs one valid answer per question');
  if (new Set(answers.map((c, q) => QUESTIONS[q].answers[c].role)).size >= RARE_BREADTH) return RARE;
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
