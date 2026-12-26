const note = (name) =>
  `https://inspect.ashwin.co.in/projects/${name.toLowerCase()}/`;
const gh = (name) => `Ashwin-S-Nambiar/${name}`;

export const projects = [
  {
    slug: 'redline',
    name: 'Redline',
    formerly: ['Quillify'],
    blurb: 'Selected changes across my projects, and when they happened.',
    url: 'https://redline.ashwin.co.in',
    repo: gh('Redline'),
    note: note('Redline'),
  },
  {
    slug: 'inspect',
    name: 'Inspect',
    formerly: ['BlogSpace'],
    blurb:
      "Read write-ups on the things I build, with notes that point at screenshots and clips like a browser's inspector.",
    url: 'https://inspect.ashwin.co.in',
    repo: gh('Inspect'),
    note: note('Inspect'),
  },
  {
    slug: 'tenzies',
    name: 'Tenzies',
    blurb:
      'Roll ten dice, hold the ones that match and roll the rest until all ten show the same number, in as few rolls as you can.',
    url: 'https://tenzies.ashwin.co.in',
    repo: gh('Tenzies'),
    note: note('Tenzies'),
  },
  {
    slug: 'movievault',
    name: 'MovieVault',
    blurb:
      'See where to stream any film, series or anime, follow franchises in order, and keep a list of what to watch next.',
    url: 'https://movievault.ashwin.co.in',
    repo: gh('MovieVault'),
    note: note('MovieVault'),
  },
  {
    slug: 'stampbook',
    name: 'Stampbook',
    formerly: ['Travel Journal'],
    blurb:
      'Log your trips as passport stamps with dates, notes and photos, and watch the map fly to every place you have been.',
    url: 'https://stampbook.ashwin.co.in',
    repo: gh('Stampbook'),
    note: note('Stampbook'),
  },
  {
    slug: 'chit',
    name: 'Chit',
    formerly: ['Add To Cart'],
    blurb:
      'A shopping list you share: add things, tick them off in red pen, and watch it update live on every phone.',
    url: 'https://chit.ashwin.co.in',
    repo: gh('Chit'),
    note: note('Chit'),
  },
  {
    slug: 'pasteup',
    name: 'Pasteup',
    formerly: ['Meme Generator'],
    blurb:
      'Pick a meme template or your own image, write the captions, drag them into place, and save, copy or share it.',
    url: 'https://pasteup.ashwin.co.in',
    repo: gh('Pasteup'),
    note: note('Pasteup'),
  },
  {
    slug: 'fandeck',
    name: 'Fandeck',
    formerly: ['Color Scheme Generator'],
    blurb:
      'Five colors from one you pick, with locks, a contrast grid and exports to CSS, Tailwind and JSON.',
    url: 'https://fandeck.ashwin.co.in',
    repo: gh('Fandeck'),
    note: note('Fandeck'),
  },
  {
    slug: 'quizzme',
    name: 'QuizzMe',
    blurb:
      'Trivia on 24 topics dealt as cards, with streaks, a scorecard and a replay of misses.',
    url: 'https://quizzme.ashwin.co.in',
    repo: gh('QuizzMe'),
    note: note('QuizzMe'),
  },
  {
    slug: 'portfolio',
    name: 'Portfolio',
    blurb:
      'Where all of this is collected, with a page and a write-up for every project.',
    url: 'https://ashwin.co.in',
    repo: gh('portfolio'),
    note: note('portfolio'),
  },
  {
    slug: 'kite',
    name: 'Kite',
    formerly: ['Markdown Editor'],
    blurb:
      'Race through Wikipedia from checkpoint to checkpoint, using only the links inside each article, in as few clicks as you can.',
    url: 'https://kite.ashwin.co.in',
    repo: gh('Kite'),
    note: note('Kite'),
  },
  {
    slug: 'tend',
    name: 'Tend',
    formerly: ['Component Library'],
    blurb:
      'A gentle medicine reminder for iPhone and Android. Reminders follow your meals and bedtime, and everything stays on your phone.',
    url: 'https://tend.ashwin.co.in',
    repo: gh('Tend'),
    note: note('Tend'),
  },
].map((p, order) => ({ formerly: [], ...p, order }));

const A = (text) => ({ kind: 'added', text });
const C = (text) => ({ kind: 'changed', text });
const F = (text) => ({ kind: 'fixed', text });
const R = (text) => ({ kind: 'removed', text });

export const releases = [
  {
    project: 'chit',
    version: '1.0',
    date: '2024-05-06',
    title: 'The first version, as Add To Cart',
    commits: ['25f228a'],
    changes: [
      A(
        'One list that everyone who opened the site shared, with an input, an add button and a cat.',
      ),
    ],
  },
  {
    project: 'movievault',
    version: '1.0',
    date: '2024-08-16',
    title: 'The first version',
    commits: ['d3b8bc4'],
    changes: [A('A watchlist with a search box.')],
  },
  {
    project: 'stampbook',
    version: '1.0',
    date: '2024-09-04',
    title: 'The first version, as Travel Journal',
    commits: ['0b81938'],
    changes: [
      A(
        'Three trips written into the code, as cards with a photo, a date and a Google Maps link.',
      ),
    ],
  },
  {
    project: 'fandeck',
    version: '1.0',
    date: '2024-09-06',
    title: 'The first version, as Color Scheme Generator',
    commits: ['bbed431'],
    changes: [
      A(
        'A color input, a dropdown of eight harmonies and five swatches from The Color API to copy.',
      ),
    ],
  },
  {
    project: 'inspect',
    version: '1.0',
    date: '2024-09-06',
    title: 'The first version',
    commits: ['0203b26'],
    changes: [
      A(
        'A form over five Latin placeholder posts. The API echoed your post back without saving it, so a reload took it away.',
      ),
    ],
  },
  {
    project: 'pasteup',
    version: '1.0',
    date: '2024-09-11',
    title: 'The first version, as Meme Generator',
    commits: ['5e1c68a'],
    changes: [
      A(
        'A random template, a box to add lines of text you could drag around, and a download button.',
      ),
    ],
  },
  {
    project: 'tenzies',
    version: '1.0',
    date: '2024-09-21',
    title: 'The first version',
    commits: ['032ff7b'],
    changes: [
      A('Flat dice in a white card, tap to hold, and confetti on a win.'),
    ],
  },
  {
    project: 'quizzme',
    version: '1.0',
    date: '2024-10-16',
    title: 'The first version',
    commits: ['fb21064'],
    changes: [
      A(
        'A form of dropdowns to set up a round, one round of questions from Open Trivia DB, and a score.',
      ),
    ],
  },
  {
    project: 'portfolio',
    version: '1.0',
    date: '2024-10-28',
    title: 'The first version',
    commits: ['92d5f99'],
    changes: [A('A page for me and the things I had built so far.')],
  },
  {
    project: 'redline',
    version: '1.0',
    date: '2025-02-06',
    title: 'The first version, as Quillify',
    commits: ['3fae2b3'],
    changes: [
      A(
        'A blog with categories, an email box to subscribe and an admin panel to write posts.',
      ),
    ],
  },
  {
    project: 'movievault',
    version: '2.0',
    date: '2026-09-17',
    title: 'Rebuilt around where to watch it tonight',
    commits: ['8c12ae9', 'e741691'],
    changes: [
      A('Where to stream, rent or buy any film, series or anime.'),
      A('Franchises in release order, with a strip of the whole series.'),
      A('Pages for people, with ratings, episodes and studios.'),
      A('Your vault of what to watch next.'),
      R(
        'Motion and the data fetching library. The motion is plain maths and the View Transitions API.',
      ),
    ],
  },
  {
    project: 'quizzme',
    version: '2.0',
    date: '2026-09-25',
    title: 'Rebuilt from the ground up',
    commits: ['f43945d'],
    changes: [
      A(
        'Pick from 24 topics, a difficulty and how many questions, or let Surprise me pick.',
      ),
      A('Streaks, results and a replay of every question you missed.'),
      A('Stats that stay in your browser.'),
      A('Sounds, with a mute that remembers you.'),
      C(
        'The start screen fits on one screen, with stickers you can drag around.',
      ),
      C(
        'Questions wait their turn for Open Trivia DB, so a round no longer fails on a busy moment.',
      ),
    ],
  },
  {
    project: 'quizzme',
    version: '2.0.1',
    date: '2026-09-25',
    title: 'Small fixes after the rebuild',
    commits: ['3a4fdb1'],
    changes: [
      F('Tap sounds played late or not at all on phones.'),
      F('Long questions and topic names overflowed on small screens.'),
      F('Switching themes flashed the wrong colors.'),
    ],
  },
  {
    project: 'fandeck',
    version: '2.0',
    date: '2026-09-26',
    title: 'Color Scheme Generator is now Fandeck',
    commits: ['45cfd29', '8e1aeb5', 'c665712'],
    changes: [
      A(
        'Five paint chips, each with its name and value, a lock and a copy button.',
      ),
      A(
        'A contrast grid of every color as text on every other, with WCAG ratios.',
      ),
      A('Exports to CSS, Tailwind, JSON and PNG.'),
      A('An OKLCH picker with an eyedropper and your recent colors.'),
      A('Undo, a shuffle on Space and palettes you can share by link.'),
      C(
        'Colors are judged on neutral grey, so there is no accent and no dark mode.',
      ),
      C('A new name and a new address, fandeck.ashwin.co.in.'),
    ],
  },
  {
    project: 'pasteup',
    version: '2.0',
    date: '2026-09-26',
    title: 'Meme Generator is now Pasteup',
    commits: ['f95c50d'],
    changes: [
      A(
        "Imgflip's top 100 templates with search, a filter by caption count and random.",
      ),
      A('Your own image, by picking, dropping or pasting it.'),
      A(
        'Captions you drag, resize and nudge with the arrow keys, in three styles.',
      ),
      A('Save, copy or share the finished meme.'),
      A('What you make is kept on this device to reopen and edit.'),
      C('Memes are drawn on a canvas in your browser, so nothing is uploaded.'),
    ],
  },
  {
    project: 'chit',
    version: '2.0',
    date: '2026-09-26',
    title: 'Add To Cart is now Chit',
    commits: ['ea582d6', 'c627648'],
    changes: [
      A(
        'A private link for every list, with a QR code at the foot of the receipt.',
      ),
      A("Tick things off in red pen and see everyone else's changes live."),
      A('Quantities read as you type, like 2 kg onions or a dozen eggs.'),
      A('Items sort themselves into sections.'),
      A("Works offline and catches up when you're back."),
      C('Lists only open from their own link, so nobody can browse them.'),
      R('The one list everyone shared, and the cat.'),
    ],
  },
  {
    project: 'movievault',
    version: '2.0.1',
    date: '2026-09-26',
    title: 'A shorter footer',
    commits: ['c9e9643'],
    changes: [C('The footer credit is just Made by Ashwin.')],
  },
  {
    project: 'stampbook',
    version: '2.0',
    date: '2026-09-27',
    title: 'Travel Journal is now Stampbook',
    commits: ['3d8d289'],
    changes: [
      A('Your own trips, kept on your device, with up to 24 photos each.'),
      A(
        'A passport stamp for every trip, in one of six shapes and three inks.',
      ),
      A('One map for the whole app that flies to each place you open.'),
      A('Search for places as you type, or drop a pin.'),
      A('Back up your book to a file and restore it.'),
      C("India's borders are drawn the way India shows them."),
      R('The three trips written into the code.'),
    ],
  },
  {
    project: 'tenzies',
    version: '2.0',
    date: '2026-09-28',
    title: 'Rebuilt as a dice tray',
    commits: ['42f80d1'],
    changes: [
      A('Real 3D dice that tumble, settle and hop when you win.'),
      A('A timer, with your best time and fewest rolls.'),
      A('Stats for every game you play.'),
      A("A hint line that warns you before a roll you'd lose."),
      A('Keyboard play: Space to roll, 1 to 0 to hold.'),
      A('Your game picks up where you left it.'),
      R('Confetti.'),
    ],
  },
  {
    project: 'quizzme',
    version: '2.1',
    date: '2026-09-28',
    title: 'Tooltips on icon buttons',
    commits: ['5fc469e'],
    changes: [
      A('Tooltips on the sound, stats, theme, leave and share buttons.'),
    ],
  },
  {
    project: 'pasteup',
    version: '2.1',
    date: '2026-09-28',
    title: 'Tooltips on icon buttons',
    commits: ['0766c6b'],
    changes: [A('Tooltips on the sound and random template buttons.')],
  },
  {
    project: 'stampbook',
    version: '2.1',
    date: '2026-09-28',
    title: 'A tooltip on the menu',
    commits: ['4c525dc'],
    changes: [A('A tooltip on the menu button.')],
  },
  {
    project: 'movievault',
    version: '2.1',
    date: '2026-09-28',
    title: 'Tooltips on icon buttons',
    commits: ['f29d7b9'],
    changes: [
      A('Tooltips on save to vault, your vault, settings and filters.'),
      A("Settings says so in its tooltip when TMDB can't be reached."),
    ],
  },
  {
    project: 'movievault',
    version: '2.1.1',
    date: '2026-09-28',
    title: 'Dependencies brought up to date',
    commits: ['ddd1edc'],
    changes: [C('React Router 8, Vite 8.3 and the latest Tabler icons.')],
  },
  {
    project: 'movievault',
    version: '2.1.2',
    date: '2026-09-30',
    title: 'A proper not-found page',
    commits: ['469f77a', '8b41671'],
    changes: [
      F(
        'Unknown links return a 404 status, with the site footer and Not found as the page title.',
      ),
    ],
  },
  {
    project: 'movievault',
    version: '2.2',
    date: '2026-10-02',
    title: 'Fewer requests, a tighter TMDB proxy',
    commits: ['baea6e6'],
    changes: [
      C(
        'The TMDB proxy accepts only the read requests the app uses, checks their parameters and keeps the API key on the server.',
      ),
      C(
        'Provider and genre lists stay cached longer than details, search and trending results, so repeated requests can reuse them.',
      ),
      C(
        'Service lists are shared and remembered for a day. Genre filters load when needed, and title data already fetched is reused.',
      ),
      R('The unused trending request when opening a title directly.'),
      A(
        'An eight-second limit on TMDB requests, with error responses kept out of the cache.',
      ),
    ],
  },
  {
    project: 'portfolio',
    version: '3.1',
    date: '2026-09-28',
    title: 'New project and lab pages',
    commits: ['75d6822', '607c73e'],
    changes: [
      A('Versions, highlights and closer looks on every project page.'),
      A('A live playground for projects that have one.'),
      C('Project and lab names are lowercase everywhere.'),
    ],
  },
  {
    project: 'inspect',
    version: '2.0',
    date: '2026-09-28',
    title: 'Rebuilt as a riso zine rack',
    commits: ['6c50876', '3a99410'],
    changes: [
      A(
        'A cover for every post, printed in pink and blue from its first letter.',
      ),
      A('Tags, search, sorting and likes.'),
      A('Comments, and yours stay.'),
      A('A writer with a live proof and drafts that save themselves.'),
      A('Import and export posts as Markdown.'),
      A('Keyboard shortcuts for reading and writing.'),
      C(
        'Real posts from DummyJSON in place of Latin placeholders, and yours are still there after a reload.',
      ),
    ],
  },
  {
    project: 'tenzies',
    version: '2.0.1',
    date: '2026-09-28',
    title: 'Numbers stop wobbling',
    commits: ['42a3525'],
    changes: [
      F(
        'The roll count moved sideways as it ticked. Every figure is the same width now.',
      ),
      C(
        'Roll, Roll anyway and Play again swap in place instead of pushing each other around.',
      ),
    ],
  },
  {
    project: 'inspect',
    version: '3.0',
    date: '2026-09-29',
    title: 'BlogSpace is now Inspect',
    commits: ['143872d', '7716643'],
    changes: [
      A('Write-ups on the things I build, one post per project or lab.'),
      A(
        'Notes that point: the part of a screenshot a note is about gets a selection box.',
      ),
      A('Clips with a timeline, and a box that follows what it points at.'),
      A('Before and after sliders and live demos inside posts.'),
      A('An RSS feed, and dark mode that follows your system.'),
      R('The feed of placeholder posts, the writer, likes and comments.'),
    ],
    notes:
      'BlogSpace had no real writing in it. Now it holds the story behind each project.',
  },
  {
    project: 'inspect',
    version: '3.0.1',
    date: '2026-09-30',
    title: 'The footer stays at the bottom',
    commits: ['f8c74b3'],
    changes: [
      F(
        'On short pages like the 404, the footer floated up under the text. It sits at the bottom of the screen now.',
      ),
    ],
  },
  {
    project: 'quizzme',
    version: '3.0',
    date: '2026-09-29',
    title: 'Dealt as a deck of cards',
    commits: ['5a3f7e1', '6b28158', '54612c1'],
    changes: [
      A(
        'Cards dealt one at a time off a visible deck, and thrown aside when you move on.',
      ),
      A(
        'A banner along the bottom that turns green or red, with the right answer in it.',
      ),
      A(
        'A scorecard with the verdict stamped on and a strip of every card, right or wrong.',
      ),
      A(
        "A line under the deal button that counts down Open Trivia DB's wait, with a cancel.",
      ),
      C(
        'A new look: trivia cards on warm paper, printed topic colors, and buttons that sink into their own edge.',
      ),
      C(
        'New type in Gabarito and Instrument Sans, and new sounds: knocks, card riffles and a marimba chime.',
      ),
      R('The draggable stickers, the loading screen and the confetti.'),
    ],
    notes:
      'The first rebuild fixed how a round plays. This one makes it look like the game it is.',
  },
  {
    project: 'portfolio',
    version: '3.1.1',
    date: '2026-09-30',
    title: 'QuizzMe, dealt as cards',
    commits: ['0482b9b', '08b49f2', 'fa69338', '020fb1f'],
    changes: [
      C(
        "QuizzMe's page follows its card deck redesign, with a new clip, screenshots and story.",
      ),
      A(
        "A closer look at QuizzMe's feedback banner, which never changes height.",
      ),
      C(
        "The Arc Reel, Cursor Preview, Expand Card and Liquid Glass labs show QuizzMe's new cover.",
      ),
    ],
  },
  {
    project: 'inspect',
    version: '2.0.1',
    date: '2026-09-28',
    title: 'The shortcuts dialog sits in the middle again',
    commits: ['5ff79f4'],
    changes: [
      F('On wide screens the shortcuts dialog opened in the top left corner.'),
    ],
  },
  {
    project: 'redline',
    version: '2.0',
    date: '2026-09-28',
    title: 'Quillify is now Redline',
    commits: ['95e1e17', '81b81d7'],
    changes: [
      A(
        'A curated changelog for my projects, with a page and a feed for each one.',
      ),
      A(
        'The newest change is circled in red, the way changes are marked on a drawing.',
      ),
      A('Filter by what changed: added, changed, fixed or removed.'),
      R('Blog posts, categories and the email list.'),
    ],
    notes:
      'Quillify was a blog, and so is BlogSpace. Two blogs was one too many, so this one became the place that keeps track of the rest.',
  },
  {
    project: 'tenzies',
    version: '1.1',
    date: '2025-02-13',
    title: 'Dice faces and a roll count',
    commits: ['4c1871a', '1d33fc5'],
    changes: [
      C('Dice show pips instead of numerals.'),
      A('A roll count and a final score after each game.'),
    ],
  },
  {
    project: 'fandeck',
    version: '1.1',
    date: '2025-02-08',
    title: 'Palettes you can share',
    commits: ['2b01e4b'],
    changes: [
      A(
        'A share link that opens the same five-color palette for someone else.',
      ),
    ],
  },
  {
    project: 'stampbook',
    version: '1.1',
    date: '2025-02-25',
    title: 'Tags for trips',
    commits: ['abb4796'],
    changes: [
      A('Tags to group trips.'),
      A('A dark mode switch and a loading state.'),
    ],
  },
  {
    project: 'quizzme',
    version: '1.1',
    date: '2025-05-01',
    title: 'An error you can read',
    commits: ['4836ce7'],
    changes: [
      F(
        'A failed question request now shows an error message instead of leaving you waiting.',
      ),
    ],
  },
  {
    project: 'portfolio',
    version: '2.0',
    date: '2025-12-07',
    title: 'The second portfolio',
    commits: ['b6d3fa5'],
    changes: [
      A(
        'A new site built with Next.js, with projects, experience and the rest of my work in one place.',
      ),
      A('An admin panel to edit the portfolio content.'),
    ],
    notes:
      'The first portfolio stays on the v1 branch. This version lives on v2.',
  },
  {
    project: 'portfolio',
    version: '3.0',
    date: '2026-08-26',
    title: 'A third way through the work',
    commits: ['fa92d1f'],
    changes: [
      A(
        'A new portfolio with a moving project carousel and a page for each project.',
      ),
      A('Project clips that play as you explore.'),
    ],
    notes:
      'This version lives on the v3 branch. The earlier sites remain on v1 and v2.',
  },
  {
    project: 'portfolio',
    version: '3.2',
    date: '2026-11-22',
    title: 'Thoughtful Engineering, with Microdose and Loka',
    commits: [
      'e85438f',
      '32e6d80',
      '7c1d607',
      '2b16417',
      'fdf588e',
      '7506082',
      '960179b',
      '0d903d1',
    ],
    changes: [
      C(
        'My current role is founding front-end engineer at Thoughtful Engineering, with its mark in the opening paragraph and the work history.',
      ),
      A(
        'Microdose and Loka, the two products I work on there, each with a clip, a phone clip, screenshots, closer looks and a story.',
      ),
      C(
        'The opening paragraph lets a company name wrap after its first word, so it stays balanced from small phones to 2560px.',
      ),
      C('The résumé, its PDF and the Eras lab follow the new role.'),
      F('Projects without a public repo no longer show a source code button.'),
      C('Twiggle Labs links to its new site.'),
    ],
  },
  {
    project: 'inspect',
    version: '3.1',
    date: '2026-11-22',
    title: 'Microdose and Loka',
    commits: ['0d5010b', '6b9fd69', '6a319ba', '01ce6a9'],
    changes: [
      A(
        'Write-ups on Microdose and Loka, the two products I work on at Thoughtful Engineering.',
      ),
      A("An annotated figure of Loka's iPhone app."),
      A(
        'A section in the portfolio write-up on keeping the opening paragraph balanced with a longer company name.',
      ),
    ],
  },
  {
    project: 'redline',
    version: '2.1',
    date: '2026-10-03',
    title: 'A share card for every revision',
    commits: ['0487c1b', '04eb130'],
    changes: [
      A(
        'Links to a project or a revision show a card of their own when shared, with its name and version.',
      ),
      C('Each project links to its write-up on Inspect.'),
    ],
  },
  {
    project: 'fandeck',
    version: '2.1',
    date: '2026-10-03',
    title: 'Shared palettes show their colors',
    commits: ['217369a'],
    changes: [
      A('A shared palette link gets a preview image made from its own colors.'),
    ],
  },
  {
    project: 'stampbook',
    version: '2.2',
    date: '2026-10-03',
    title: 'Ready from the first paint',
    commits: ['141af88', 'ebbd7fa'],
    changes: [
      C(
        'The header, footer and paper appear before any script loads, and a reload keeps your stamps in view.',
      ),
      A('Map tiles you have already seen are kept, so a reload reuses them.'),
      C(
        'The photos in the three starter trips load when you open one, so they no longer hold up the map.',
      ),
    ],
  },
  {
    project: 'inspect',
    version: '3.0.2',
    date: '2026-10-07',
    title: 'Project write-ups and notes',
    commits: ['5c896a6', 'c86cdd1', '0e937be', '11e7a1b', '62261ed'],
    changes: [
      C(
        'Posts are split in two: a write-up tells the story of a whole project, and a note covers one part of it.',
      ),
      A(
        'Write-ups on MovieVault, Redline, QuizzMe, Tenzies, Stampbook, Pasteup, Fandeck, Chit, Inspect and the portfolio.',
      ),
      A(
        'A device switch that shows the same screen on an iPhone, an iPad and a desktop.',
      ),
      A('Two clips of the same move, compared under one divider.'),
      A(
        'A contents bar on phones and tablets that names the section you are in.',
      ),
    ],
  },
  {
    project: 'portfolio',
    version: '3.1.2',
    date: '2026-10-12',
    title: 'ashwin.co.in, now playing and a résumé',
    commits: ['91cf262', '237d04f', 'a9af149', '6d868bb', 'c55b08c'],
    changes: [
      C(
        'This version moved to ashwin.co.in. The last one is at v2.ashwin.co.in.',
      ),
      A(
        'A line on the home page with what I last played on Spotify and last watched on Simkl.',
      ),
      A('A résumé page, with the PDF to download.'),
      A('Links to v1 and v2 in the footer.'),
    ],
  },
  {
    project: 'movievault',
    version: '2.3',
    date: '2026-10-14',
    title: 'Straight to TMDB, and a move to Cloudflare',
    commits: ['58d55ae', '77b541b', '87116cd', '3b0351c'],
    changes: [
      C(
        'Outside India the app calls TMDB directly. In India, where most providers block it, requests still go through the proxy.',
      ),
      C('If one route to TMDB fails, the app tries the other.'),
      C('Hosting moved from Vercel to Cloudflare Pages.'),
      F('Images no longer flash before they fade in.'),
    ],
  },
  {
    project: 'portfolio',
    version: '3.1.3',
    date: '2026-11-10',
    title: 'Labs you can paste and run',
    commits: ['9378d68', '4759cb2', '872158b', '21c9bad', '8bbd2cf'],
    changes: [
      A(
        'The code in a lab is now everything it needs: the component, its styles and an example, with steps to install it.',
      ),
      A(
        'Three labs from my work on Microdose: Micro, Flow Run and Studio on iPhone.',
      ),
      A('Surface Studies and Dot Navigation.'),
      F('Images and clips no longer flash when a page reloads.'),
    ],
  },
  {
    project: 'portfolio',
    version: '3.3',
    date: '2026-12-23',
    title: 'Labs on an endless canvas',
    commits: ['0b7ec9d', 'eb5b35f', '522332a'],
    changes: [
      A(
        'The labs sit on a canvas that repeats in every direction. Drag, scroll, swipe or use the arrow keys, or pick one from the index.',
      ),
      A(
        'Seven labs taken from my projects: Pip, OKLCH Picker, Course Map, Dice on Felt, Passport Stamps, Film Case and Avatar Picker.',
      ),
      A(
        'Pages for the manifesto and the Thoughtful Engineering site, both made at the studio.',
      ),
      R('Ten generic labs, including Liquid Glass and Command Palette.'),
    ],
  },
  {
    project: 'portfolio',
    version: '3.4',
    date: '2026-12-25',
    title: 'A song and a show, built from bricks',
    commits: ['f746be3', '45ce918', '7765f3d', 'c37eb7a', 'a043eb8', '1242135'],
    changes: [
      C(
        'Last played and last watched are toy bricks. Press one and it comes apart and rebuilds with the details inside.',
      ),
      F(
        'Those details open on touch screens too. Before, they needed a hover.',
      ),
      C(
        'The home page fits one screen on phones and tablets, with the reel in a single straight row.',
      ),
      C(
        'A shorter introduction, with lines that come out even on every screen.',
      ),
      A('The new home page in the Eras lab, and tablet shots for its stops.'),
    ],
  },
  {
    project: 'portfolio',
    version: '3.5',
    date: '2026-12-26',
    title: 'Kite and Tend',
    commits: ['d6d5995', '26fe094', '4cd3ce3', '6009d40', 'ca1305a'],
    changes: [
      A('Pages for Kite and Tend, here and on v2, with new clips and figures.'),
      C("Loka's iPhone screens sit in device frames, like the rest."),
    ],
  },
  {
    project: 'inspect',
    version: '3.2',
    date: '2026-12-26',
    title: 'Clips at normal speed',
    commits: ['b582562', 'db51125', '19e9198', '17093be', 'f7a21fa'],
    changes: [
      C(
        'Clips play at normal speed, and the fast ones have a slow motion button.',
      ),
      A('Write-ups on the manifesto and the Thoughtful Engineering site.'),
      C(
        "The Loka write-up covers the move to a tabbed app and links to Loka's open source repo.",
      ),
      A('A last updated date at the end of posts that were revised.'),
    ],
  },
  {
    project: 'inspect',
    version: '3.3',
    date: '2026-12-26',
    title: 'Kite, Tend and new thumbnails',
    commits: ['55faa84', '6655b9d', 'eb23d9c', '73943e5'],
    changes: [
      A('Write-ups on Kite and Tend.'),
      C('Loka, Microdose and Thoughtful Engineering have new thumbnails.'),
    ],
  },
  {
    project: 'kite',
    version: '1.0',
    date: '2024-09-23',
    title: 'The first version, as Markdown Editor',
    commits: ['459fb70'],
    changes: [
      A(
        'A notes sidebar and a Markdown editor, with the notes saved in Firebase.',
      ),
    ],
  },
  {
    project: 'kite',
    version: '2.0',
    date: '2026-10-07',
    title: 'Markdown Editor is now Kite',
    commits: ['2069341', '318673c'],
    changes: [
      A(
        'A race through Wikipedia: a start, two checkpoints and a finish, moving only by the links inside each article.',
      ),
      A(
        'The same course for everyone each day, and new ones whenever you like.',
      ),
      A('A timed run: ten minutes, five checkpoints, in any order.'),
      A(
        'The shortest route for every leg, shown beside yours when you finish.',
      ),
      A('Your card as a link, so a friend can race the same course.'),
      R('The Markdown editor.'),
    ],
  },
  {
    project: 'kite',
    version: '2.1',
    date: '2026-10-10',
    title: 'Quicker between articles',
    commits: ['f835314', 'd03c23c', '1f65068'],
    changes: [
      C(
        'Articles are remembered for the session and can load ahead when you point at a link.',
      ),
      A('A game menu to save and leave, restart or quit.'),
      C('Link previews show a short summary and stay clear of the link.'),
      C('New sounds for buttons and for moving between articles.'),
      C('The map and the article keep the same layout from start to finish.'),
    ],
  },
  {
    project: 'kite',
    version: '2.2',
    date: '2026-12-26',
    title: 'Missed days and best runs',
    commits: ['779a0ae'],
    changes: [
      A('Play a day you missed this week.'),
      A('Your best run on a course is kept.'),
      C('Buttons and labels stay on one line on every screen.'),
    ],
  },
  {
    project: 'tend',
    version: '0.1',
    date: '2024-11-08',
    title: 'The first version, as Component Library',
    commits: ['ce29e8b'],
    changes: [
      A('Badges, banners, cards, testimonials and tooltips, built in React.'),
    ],
  },
  {
    project: 'tend',
    version: '1.0',
    date: '2026-10-19',
    title: 'Component Library is now Tend, for Android',
    commits: ['7664506', '6d2853b', '3063aed'],
    changes: [
      A(
        'Medicine reminders on the minute, tied to waking, meals or bedtime, with a follow-up if nothing is logged.',
      ),
      A('Taken, Snooze and Skip right from the notification.'),
      A(
        'Every kind of medicine, with flexible schedules and different doses at different times.',
      ),
      A('Refill warnings, home-screen widgets and a backup you can restore.'),
      A('No account and no server. Nothing leaves the phone.'),
      R('The component library.'),
    ],
  },
  {
    project: 'tend',
    version: '1.0.1',
    date: '2026-10-20',
    title: 'A tidier night screen',
    commits: ['eabffdf', '141692b'],
    changes: [
      C("The night screen's tab bar matches the sky, in the light theme too."),
      F(
        'Status bar icons stay readable after switching between light and dark.',
      ),
      C('Restore opens a Tend backup file directly.'),
    ],
  },
  {
    project: 'tend',
    version: '1.1.0',
    date: '2026-12-26',
    title: 'Tend for iPhone and iPad',
    commits: ['3d74b81', '93a12dd', '317cd62', 'be9918b', '9d797cd'],
    changes: [
      A(
        'An iPhone and iPad app in SwiftUI, with the same features and backups that open on either.',
      ),
      A(
        'Log a late dose for now or for when it was due, and sort out the ones you never logged.',
      ),
      A('History by day, week, month or any two dates.'),
      C('Layouts that use the whole screen on tablets.'),
      C('A shorter start, and a quicker one on iPhone.'),
    ],
  },
  {
    project: 'tend',
    version: '1.1.1',
    date: '2026-12-26',
    title: 'Easier to read at night and on small phones',
    commits: ['824203e', 'b503f47', 'b5220be', '813deb6'],
    changes: [
      C("Shorter messages after you log a dose, so the medicine's name fits."),
      C("The dose sheet is only as tall as what's in it."),
      F('Text, tabs and buttons stay readable in the dark and at night.'),
      F('Large text and small phones no longer cut off or squash buttons.'),
    ],
  },
];
