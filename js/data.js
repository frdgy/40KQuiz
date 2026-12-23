// All quiz content lives here. To add a role or question, edit this file and
// run `npm test`: the tests check that the scoring stays balanced.
//
// Tone rule: questions and answers are sincere. `heard` (what the clerk wrote
// down) and the roles are the joke, and never appear before the result page.

// `kin` is the role that also gains a little from each answer.
// Kinships come in mutual pairs.
export const ROLES = {
  door: {
    kin: 'lectern',
    title: 'Servitor, door-opening pattern',
    short: 'a door servitor',
    verdict: 'You contain multitudes. These will be removed to make room for the door.',
    about: 'You will stand beside one door aboard one ship and open it when somebody approaches. The mind you brought to these questions was deeper than the post requires, and a surgeon has been informed.',
    facts: [
      ['Department', 'Adeptus Mechanicus, Portals (Minor)'],
      ['You report to', 'The door'],
      ['Term of service', 'Until the ship is lost, then a while longer'],
      ['Opportunities for growth', 'A second door, if one is fitted'],
    ],
  },
  cape: {
    kin: 'starch',
    title: 'Skin-cape',
    short: 'a skin-cape',
    verdict: 'You have always sensed there was more to you than the surface. There was. We only need the surface.',
    about: 'You will be worn at the shoulder by a very tall person who prefers not to say which Legion he is with. You will travel widely, mostly at night, and be the first thing anybody notices about him.',
    facts: [
      ['Department', 'Clerical error, under review since M31'],
      ['You report to', 'The left pauldron'],
      ['Term of service', 'Several centuries, if kept out of the damp'],
      ['Opportunities for growth', 'None. Some shrinkage'],
    ],
  },
  lantern: {
    kin: 'kindling',
    title: 'Magos’s lantern',
    short: 'a Magos’s lantern',
    verdict: 'You asked to bring light to others. The other is named Magos Vhent-9, and he has misplaced a screw.',
    about: 'You will be held over a workbench by the fourth mechadendrite from the left. Your insight will reveal corrosion, stripped threads and, on feast days, a slightly nicer workbench.',
    facts: [
      ['Department', 'Adeptus Mechanicus, Bench Lighting'],
      ['You report to', 'A mechadendrite'],
      ['Term of service', 'Until the Magos upgrades his eyes'],
      ['Opportunities for growth', 'A brighter setting'],
    ],
  },
  skull: {
    kin: 'cherub',
    title: 'Servo-skull',
    short: 'a servo-skull',
    verdict: 'Your mind is remarkable. We are keeping the box it came in.',
    about: 'You will hover behind an official and carry a tape measure. This is among the highest honours open to the faithful dead, and you will note that the second half of that has not been arranged yet.',
    facts: [
      ['Department', 'Adeptus Administratum, Measuring'],
      ['You report to', 'Whoever holds the other end of the tape'],
      ['Term of service', 'Begins after a brief appointment'],
      ['Opportunities for growth', 'A candle, on top'],
    ],
  },
  starch: {
    kin: 'cape',
    title: 'Corpse-starch, standard ration',
    short: 'corpse-starch',
    verdict: 'You wanted to give yourself to those in need. Serves six.',
    about: 'You will bring a hab-block together around the table. Your warmth, your patience and your long history of caring for other people will come through as a faint saltiness.',
    facts: [
      ['Department', 'Departmento Munitorum, Catering'],
      ['You report to', 'The ladle'],
      ['Term of service', 'Lunch'],
      ['Opportunities for growth', 'Seconds'],
    ],
  },
  seal: {
    kin: 'example',
    title: 'Purity seal',
    short: 'a purity seal',
    verdict: 'You value commitment. You have been committed to a kneecap.',
    about: 'You will be pressed in hot wax to the armour of a Space Marine and carried into the worst places in the galaxy. You will flap. A prayer is written on you, and nobody has checked the spelling.',
    facts: [
      ['Department', 'Adeptus Ministorum, Stationery'],
      ['You report to', 'The kneecap'],
      ['Term of service', 'One battle, or the first strong wind'],
      ['Opportunities for growth', 'The other kneecap'],
    ],
  },
  kindling: {
    kin: 'lantern',
    title: 'Astronomican kindling',
    short: 'kindling for the Astronomican',
    verdict: 'You said you wanted to be part of something larger than yourself. It is a fire.',
    about: 'Every ship in the Imperium steers by a great light on Terra, and today some of it will be you. A thousand of your new colleagues start this morning. There is no afternoon.',
    facts: [
      ['Department', 'Adeptus Astronomica, Fuel'],
      ['You report to', 'The Chamber, promptly'],
      ['Term of service', 'Brief'],
      ['Opportunities for growth', 'Upward, as smoke'],
    ],
  },
  stool: {
    kin: 'sandbag',
    title: 'Inquisitor’s footstool',
    short: 'an Inquisitor’s footstool',
    verdict: 'You have spent your life lifting others up. Eleven inches will do.',
    about: 'You will be present for some of the most secret conversations in the Imperium, all of them at ankle height. You are cleared to hear everything because nobody expects you to do anything about it.',
    facts: [
      ['Department', 'Holy Ordos, Soft Furnishings'],
      ['You report to', 'Both heels'],
      ['Term of service', 'Until reupholstered'],
      ['Opportunities for growth', 'Ottoman'],
    ],
  },
  lectern: {
    kin: 'door',
    title: 'Living lectern',
    short: 'a living lectern',
    verdict: 'You are a wonderful listener. The sermon is nine hours long.',
    about: 'You will hold a very large book in front of a very loud man. You asked to bear witness, and you will be close enough to feel it on your face.',
    facts: [
      ['Department', 'Adeptus Ministorum, Fixtures'],
      ['You report to', 'The book'],
      ['Term of service', 'Until the end of the sermon. See above'],
      ['Opportunities for growth', 'A heavier book'],
    ],
  },
  example: {
    kin: 'seal',
    title: 'Commissar’s visual aid',
    short: 'a Commissar’s visual aid',
    verdict: 'You hoped your story might help someone. It will help the entire front rank.',
    about: 'You will stand slightly apart from the regiment while the Commissar explains the importance of not retreating. There will be a short demonstration. Morale has never been better.',
    facts: [
      ['Department', 'Officio Prefectus, Training Materials'],
      ['You report to', 'The Commissar, once'],
      ['Term of service', 'One lecture'],
      ['Opportunities for growth', 'You will be mentioned in later lectures'],
    ],
  },
  sandbag: {
    kin: 'stool',
    title: 'Sandbag, Death Korps of Krieg',
    short: 'a sandbag on Krieg',
    verdict: 'You are the one everybody shelters behind. We have drawn a diagram.',
    about: 'You will be placed on top of a sandbag and underneath a sandbag. The Korps has never complained about conditions in the trench, and they speak very highly of you, or would if they spoke.',
    facts: [
      ['Department', 'Astra Militarum, Earthworks'],
      ['You report to', 'The sandbag above'],
      ['Term of service', 'Seventeen years, or until the whistle'],
      ['Opportunities for growth', 'Top row'],
    ],
  },
  cherub: {
    kin: 'skull',
    title: 'Censer cherub',
    short: 'a censer cherub',
    verdict: 'You never lost your sense of wonder. It has been fitted with a small propeller.',
    about: 'You will flutter around a cathedral trailing incense and bumping softly into the windows. Pilgrims will look up, see you, and feel something they decide is awe.',
    facts: [
      ['Department', 'Adeptus Ministorum, Air Quality'],
      ['You report to', 'The smell'],
      ['Term of service', 'Until the next window'],
      ['Opportunities for growth', 'Prevented, at some expense'],
    ],
  },
};

const a = (role, text, heard) => ({ role, text, heard });

export const QUESTIONS = [
  { ask: 'When the room goes quiet and no one needs anything from you, who is still there?', answers: [
    a('lantern', 'Someone watchful. I notice more when I’m not performing.', 'Stays on in an empty room.'),
    a('sandbag', 'Someone tired, if I’m honest. I’ve been holding things up for a long time.', 'Load-bearing. Arrives pre-compressed.'),
    a('cape', 'I’m not sure. I’ve worn so many faces for other people.', 'Is mostly surface.'),
    a('door', 'Someone waiting. I’ve always felt I was about to begin.', 'Good at waiting. Has not asked what for.'),
  ] },
  { ask: 'What do you hope outlives you?', answers: [
    a('skull', 'The way I think. I’d like to be a voice someone still hears.', 'Consents to use of head.'),
    a('starch', 'The people I fed and sheltered. That would be enough.', 'Wishes to nourish others. Did not specify how.'),
    a('stool', 'Nothing with my name on it. Just some ease I made for someone.', 'Wants to make somebody comfortable. Height acceptable.'),
    a('kindling', 'One bright thing. I would rather burn than linger.', 'Volunteered. We have this in writing.'),
  ] },
  { ask: 'Think of a promise you kept long after it stopped being easy. Why did you keep it?', answers: [
    a('seal', 'Because my word is the only thing that is wholly mine.', 'Adheres. Continues to adhere when wet.'),
    a('lectern', 'Because someone was leaning on it, even if they never knew.', 'Can be leaned on.'),
    a('example', 'Because I was afraid of who I’d be if I broke it.', 'Responds to fear. Will help others do the same.'),
    a('cherub', 'Because I still believe in the person who made it.', 'Unspoiled. Keep away from newspapers.'),
  ] },
  { ask: 'When did you last change your mind about something that mattered?', answers: [
    a('door', 'Recently. I try to stay open.', 'Opens. Closing still to be tested.'),
    a('skull', 'It happens slowly. I turn a thing over for years before I set it down.', 'Thinks for years. Rest of body not involved.'),
    a('seal', 'Rarely. What I’ve committed to has made me who I am.', 'Sets hard within seconds of pressing.'),
    a('example', 'When I saw what my certainty had cost somebody else.', 'Accepts that one person’s misfortune can teach a regiment.'),
  ] },
  { ask: 'What do people come to you for?', answers: [
    a('lantern', 'Clarity. I help them see what was already in front of them.', 'Effective to about four metres.'),
    a('starch', 'Comfort. I’m the one with something warm on the stove.', 'Is something warm. We have a stove.'),
    a('lectern', 'A steady place to say the difficult thing aloud.', 'Remains at chest height throughout.'),
    a('cape', 'Protection. I put myself between them and the weather.', 'Water-resistant.'),
  ] },
  { ask: 'Where do you carry your grief?', answers: [
    a('sandbag', 'Low and heavy. It has made me harder to knock down.', 'Low centre of gravity.'),
    a('stool', 'In my back. I’ve bent a long way under it, and I’m still here.', 'Already bends at the correct angle.'),
    a('kindling', 'Close to the surface. It catches at the smallest thing.', 'Low ignition point.'),
    a('cherub', 'I try to rise above it, and most days I do.', 'Can hover.'),
  ] },
  { ask: 'What would you do with a year in which nothing was asked of you?', answers: [
    a('kindling', 'Give myself completely to one thing, and see what’s left.', 'We checked. Nothing is left.'),
    a('door', 'The same small things, done properly. There’s dignity in repetition.', 'Enjoys repetition. Repetition has been arranged.'),
    a('lectern', 'Read. Listen. Let other people’s words rest in me for a while.', 'Fits most hymnals.'),
    a('starch', 'Let myself come apart a little, and find out what I’m made of.', 'Is made of about 60% water. Will need drying.'),
  ] },
  { ask: 'Which truth about yourself took the longest to accept?', answers: [
    a('skull', 'That I live mostly in my head.', 'Remainder is surplus.'),
    a('cape', 'That my skin is thinner than I pretend.', 'Supple. Minimal tanning required.'),
    a('cherub', 'That part of me never quite grew up.', 'Saves us a step.'),
    a('sandbag', 'That I may not be the hero, and the line still needs holding.', 'Will lie along the line. Stackable.'),
  ] },
  { ask: 'Someone you love is about to make a mistake you once made. What do you do?', answers: [
    a('lantern', 'Go with them, and keep a light on the path.', 'Portable.'),
    a('stool', 'Let them. I’ll be there to take the weight when it lands.', 'Rated for one Inquisitor in full plate.'),
    a('seal', 'Tell them once, in writing, so they can return to it when they’re ready.', 'Comes with own text.'),
    a('example', 'Show them the scar. I’d rather be a warning than a silence.', 'Would rather be a warning.'),
  ] },
  { ask: 'How do you recognise a good ending?', answers: [
    a('door', 'Something opens on the other side of it.', 'Has grasped the principle of doors.'),
    a('lantern', 'It throws light back on everything that came before.', 'Wide beam.'),
    a('example', 'It comes suddenly, and everyone who sees it understands.', 'Agreed. No changes.'),
    a('skull', 'You go on thinking about it long after it’s over.', 'Willing to work after it’s over.'),
  ] },
  { ask: 'What have you had to give up to become who you are?', answers: [
    a('cape', 'An older version of me. I shed it, and something truer was underneath.', 'Comes off in one piece.'),
    a('seal', 'The option of leaving. I chose one thing and stayed with it.', 'Does not peel.'),
    a('starch', 'Parts of myself, to people who needed them more.', 'Already in portions.'),
    a('kindling', 'My caution. I’ve never felt so alive as when I let it go.', 'No safety concerns raised.'),
  ] },
  { ask: 'If your whole life were one sentence, what would the verb be?', answers: [
    a('stool', 'To support.', 'Sits level on most floors.'),
    a('sandbag', 'To endure.', 'Stops small-arms fire. Some of it.'),
    a('lectern', 'To bear witness.', 'Present at all sermons. Cannot leave.'),
    a('cherub', 'To wonder.', 'Eyes point up.'),
  ] },
];
