# 40KQuiz

What is your job in the Imperium?

A twenty-question personality quiz set in the Warhammer 40,000 universe. The
questions are sincere. The jobs are not.

## Run it

It is a static site with no build step. It uses ES modules, so it needs a
server and won't work if you open `index.html` straight from disk.

    npm install
    npm start        # http://localhost:8040

## Test it

    npm test                          # content and scoring
    npx playwright install chromium   # first time only
    npm run e2e                       # full runs on desktop and phone sizes

## Change it

| File | What it holds |
| --- | --- |
| `js/data.js` | Every question, answer, clerk's note and role |
| `js/engine.js` | Scoring |
| `js/art.js` | The illustrations |
| `js/app.js` | Screens and navigation |

If you add or reorder questions, also bump `KEY` in `js/app.js`.

Each answer gives 2 points to its role and 1 to that role's `kin`. The highest
score wins, and ties go to the role chosen most recently. `npm test` fails if a
role can't be reached, if one comes up too often or too rarely, or if a question
gives the joke away early.

One role is rare: Toxic Sludge Declogger. No answer points at it. It goes to
anyone whose answers cover 17 or more different roles, which is about 1.4% of
random runs, and it turns the whole page gold. `RARE_BREADTH` in `js/engine.js`
sets how rare it is. To see it without the luck, open `/#declogger`.

Keep the questions and answers earnest. The joke lives in `heard` and in the
roles, which stay hidden until the result page.

## Credits

An unofficial fan parody. Warhammer 40,000 belongs to Games Workshop, who did not
make or endorse this. The illustrations are original. The Grenze and Grenze
Gotisch fonts are used under the SIL Open Font License (`fonts/OFL.txt`).
