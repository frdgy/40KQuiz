import { test, expect } from '@playwright/test';
import { QUESTIONS, ROLES } from '../js/data.js';
import { assign } from '../js/engine.js';
import { variedAnswers } from './helpers.js';

const heading = (page) => page.getByRole('heading', { level: 1 });
const answer = (page, q, i) => page.getByRole('button', { name: QUESTIONS[q].answers[i].text }).click();
const noSideScroll = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);

async function complete(page, picks) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Begin' }).click();
  for (const [q, i] of picks.entries()) {
    await expect(heading(page)).toHaveText(QUESTIONS[q].ask);
    await answer(page, q, i);
  }
}

test('a full run gives the role the engine predicts, with the clerk’s notes', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const picks = QUESTIONS.map((_, q) => q % 4);
  await complete(page, picks);
  await expect(heading(page)).toHaveText(ROLES[assign(picks)].title);
  await expect(heading(page)).toBeFocused();
  await expect(page.locator('.ledger li')).toHaveCount(QUESTIONS.length);
  await expect(page.locator('.heard').first()).toContainText(QUESTIONS[0].answers[picks[0]].heard);
  expect(await noSideScroll(page)).toBe(true);
  expect(errors).toEqual([]);
});

test('works by keyboard alone', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Begin' }).focus();
  await page.keyboard.press('Enter');
  for (const q of QUESTIONS) {
    await expect(heading(page)).toHaveText(q.ask);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
  }
  await expect(heading(page)).toHaveText(ROLES[assign(QUESTIONS.map(() => 0))].title);
});

test('back returns to the previous question, and a reload keeps your place', async ({ page }) => {
  await complete(page, [0, 1]);
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(heading(page)).toHaveText(QUESTIONS[1].ask);
  await page.reload();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(heading(page)).toHaveText(QUESTIONS[1].ask);
});

test('a double-click answers only one question', async ({ page }) => {
  await complete(page, []);
  await page.getByRole('button', { name: QUESTIONS[0].answers[2].text }).dblclick();
  await expect(heading(page)).toHaveText(QUESTIONS[1].ask);
});

test('corrupt saved answers are ignored', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('40kquiz-answers-v2', '[9,"x"]'));
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Begin' })).toBeVisible();
});

test('the copied result links to a page that shows the role', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const picks = QUESTIONS.map(() => 3);
  const id = assign(picks);
  await complete(page, picks);
  await page.getByRole('button', { name: 'Copy my result' }).click();
  await expect(page.locator('#copied')).toContainText('Copied');
  const text = await page.evaluate(() => navigator.clipboard.readText());
  const friend = await context.newPage();
  await friend.goto(text.match(/http\S+/)[0]);
  await expect(heading(friend)).toHaveText(ROLES[id].title);
  await expect(friend.locator('.ledger')).toHaveCount(0);
  await friend.getByRole('button', { name: 'Find your own place' }).click();
  await expect(heading(friend)).toHaveText(QUESTIONS[0].ask);
  expect(new URL(friend.url()).hash).toBe('');
});

test('the rare job turns the page gold, and appealing turns it back', async ({ page }) => {
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await complete(page, variedAnswers());
  await expect(heading(page)).toHaveText('Toxic Sludge Declogger');
  expect(await background()).toBe('rgb(226, 169, 28)');
  await expect(page.getByText('by rare and solemn decree')).toBeVisible();
  await expect(page.locator('.wax')).toHaveCount(0);
  await page.getByRole('button', { name: 'Appeal the decision' }).click();
  await expect(heading(page)).toHaveText(QUESTIONS[0].ask);
  expect(await background()).toBe('rgb(5, 4, 4)');
});

for (const id of Object.keys(ROLES)) {
  test(`the ${id} page fits the screen`, async ({ page }) => {
    await page.goto(`/#${id}`);
    await expect(heading(page)).toHaveText(ROLES[id].title);
    expect(await noSideScroll(page)).toBe(true);
  });
}
