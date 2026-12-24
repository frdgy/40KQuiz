import { QUESTIONS, ROLES } from './data.js';
import { assign, isComplete, isValid } from './engine.js';
import { ART, ASSESSOR } from './art.js';

// Bump the version when questions are added or reordered, so answers saved
// against the old order are dropped.
const KEY = '40kquiz-answers-v2';
const app = document.getElementById('app');
const status = document.getElementById('status');

// Storage is a convenience: refreshing mid-quiz keeps your place. It can be
// missing or throw (private windows, sandboxed frames), so never rely on it.
const store = {
  load() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(KEY));
      return isValid(saved) ? saved : [];
    } catch { return []; }
  },
  save(value) {
    try { sessionStorage.setItem(KEY, JSON.stringify(value)); } catch { /* fine */ }
  },
};

let answers = store.load();

const roleInUrl = () => {
  const id = location.hash.slice(1);
  return Object.hasOwn(ROLES, id) ? id : null;
};

function show(html, name, rare = false) {
  app.innerHTML = html;
  document.body.toggleAttribute('data-rare', rare);
  document.querySelector('meta[name=theme-color]').content = rare ? '#e2a91c' : '#050404';
  document.body.dataset.screen = name;
  document.body.style.setProperty('--burn', answers.length / QUESTIONS.length);
  scrollTo(0, 0);
}

/** Render, then move focus to the new heading so keyboard and screen-reader users follow along. */
function go(render) {
  render();
  app.querySelector('h1')?.focus({ preventScroll: true });
}

const stage = (panel) => `<section class="stage"><div class="art">${ASSESSOR}</div><div class="panel">${panel}</div></section>`;

function intro() {
  const started = answers.length > 0;
  show(stage(`
    <h1 tabindex="-1">What is your place in the Imperium?</h1>
    <p class="lead">Among countless billions, one role was made for you. These twenty questions will help you find it.</p>
    <p>Take your time. Answer as the person you are, not the one you think we are looking for. Every life has its purpose, and every answer is read with care.</p>
    <div class="row"><button class="main" data-do="${started ? 'resume' : 'begin'}">${started ? 'Continue' : 'Begin'}</button>
    ${started ? '<button class="quiet" data-do="begin">Start again</button>' : ''}</div>`), 'intro');
}

function question() {
  const n = answers.length;
  const q = QUESTIONS[n];
  show(stage(`
    <p class="count">Question ${n + 1} of ${QUESTIONS.length}</p>
    <h1 tabindex="-1">${q.ask}</h1>
    <ul class="answers">${q.answers.map((x, i) => `<li><button data-answer="${i}">${x.text}</button></li>`).join('')}</ul>
    <button class="quiet" data-do="back">Back</button>`), 'question');
}

function ledger(id) {
  const rows = QUESTIONS.map((q, i) => {
    const x = q.answers[answers[i]];
    const decisive = x.role === id;
    return `<li${decisive ? ' class="decisive"' : ''}>
      <p class="ask">${q.ask}</p>
      <p class="said"><span>You said</span>${x.text}</p>
      <p class="heard"><span>We wrote down</span>${x.heard}</p>
      ${decisive ? '<p class="wax">Decisive</p>' : ''}</li>`;
  }).join('');
  return `<section class="ledger"><div class="wrap">
    <h2>How we reached this decision</h2>
    <p>${ROLES[id].rare
    ? 'No single answer was decisive. Yours ran in so many directions that we could think of only one other thing with that many bends.'
    : 'Your answers were read with care by a clerk who has nineteen seconds per citizen.'}</p>
    <ol>${rows}</ol></div></section>`;
}

function result() {
  const shared = roleInUrl();
  const own = isComplete(answers) ? assign(answers) : null;
  const id = shared ?? own;
  const mine = id === own;
  const r = ROLES[id];
  const decree = r.rare ? ', by rare and solemn decree,' : '';
  show(`<section class="verdict"><div class="wrap">
      <div class="object">${ART[id]}</div>
      <div>
        <p class="count">${mine ? `You have${decree} been assigned to serve as` : `A citizen you may know was${decree} assigned to serve as`}</p>
        <h1 tabindex="-1">${r.title}</h1>
        <p class="lead">${r.verdict}</p>
        <p>${r.about}</p>
        <dl>${r.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <div class="row">${mine
    ? '<button class="main" data-do="copy">Copy my result</button><button class="quiet" data-do="begin">Appeal the decision</button>'
    : '<button class="main" data-do="begin">Find your own place</button>'}</div>
        <p id="copied" role="status"></p>
      </div></div></section>
    ${mine ? ledger(id) : ''}`, 'result', !!r.rare);
}

async function copy() {
  const id = assign(answers);
  const url = `${location.href.split('#')[0]}#${id}`;
  const text = `I answered twenty searching questions about my inner life. The Imperium has assigned me to serve as ${ROLES[id].short}. ${url}`;
  const out = document.getElementById('copied');
  try {
    await navigator.clipboard.writeText(text);
    out.textContent = ROLES[id].rare
      ? 'Copied. You will have two centuries to tell your family.'
      : 'Copied. Tell your family while you can.';
  } catch {
    out.textContent = text; // clipboard blocked: show it so it can be selected
  }
}

function clearHash() {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}

const actions = {
  begin() { answers = []; store.save(answers); clearHash(); go(question); },
  resume() { go(question); },
  back() {
    if (!answers.length) return go(intro);
    answers = answers.slice(0, -1);
    store.save(answers);
    go(question);
  },
  copy,
};

app.addEventListener('click', (e) => {
  const button = e.target.closest('button');
  if (!button) return;
  if (button.dataset.do) return actions[button.dataset.do]();
  // A double-click's second half would otherwise answer the next question too.
  if (e.detail > 1) return;
  answers = [...answers, Number(button.dataset.answer)];
  store.save(answers);
  if (!isComplete(answers)) return go(question);
  go(result);
  status.textContent = `Assigned: ${ROLES[assign(answers)].title}`;
});

function start() {
  if (roleInUrl() || isComplete(answers)) result();
  else intro();
}
addEventListener('hashchange', start);
start();
