/* Every door on the Big Timeline, in order of time. year: where its picture goes (for a pair, the earlier of the two; year2 the later).
   ready: the door opens. sticker: drawn in kit/stickers/<slug>.js. go: groups for the grown-ups page. */
(function () {
  var HD = window.HD;
  HD.PLACES = [
    { slug: 'roman-town',  year: 60,   when: 'AD 60',  name: 'The town that burned',       about: 'Roman Colchester and Boudica' },
    { slug: 'castle',      year: 1076, when: '1076',   name: 'The biggest castle keep',        about: 'Colchester Castle and the Normans' },
    { slug: 'words',       year: 1476, when: '1476',   name: 'Spreading the word',         about: 'William Caxton and Tim Berners-Lee', year2: 1989 },
    { slug: 'explorers',   year: 1492, when: '1492',   name: 'Over the sea, up to the Moon', about: 'Christopher Columbus and Neil Armstrong', year2: 1969 },
    { slug: 'queens',      year: 1558, when: '1558',   name: 'Two queens',                 about: 'Elizabeth I and Victoria', year2: 1837 },
    { slug: 'painters',    year: 1565, when: '1565',   name: 'Jump into a painting',       about: 'Pieter Bruegel and L. S. Lowry', year2: 1930 },
    { slug: 'gunpowder',   year: 1605, when: '1605',   name: 'Remember, remember',         about: 'The Gunpowder Plot and Bonfire Night' },
    { slug: 'fire',        year: 1666, when: '1666',   name: 'The Great Fire of London',   about: 'How one small fire burned a city' },
    { slug: 'nurses',      year: 1855, when: '1855',   name: 'The lamp and the hotel',     about: 'Florence Nightingale and Mary Seacole' },
    { slug: 'flight',      year: 1903, when: '1903',   name: 'Twelve seconds in the sky',  about: 'The Wright brothers’ first flight' },
    { slug: 'titanic',     year: 1912, when: '1912',   name: 'The biggest ship',           about: 'Titanic, and how ships got safer' },
    { slug: 'fairness',    year: 1913, when: '1913',   name: 'That’s not fair!',           about: 'Emily Davison and Rosa Parks', year2: 1955 },
    { slug: 'cavell',      year: 1915, when: '1915',   name: 'The secret helpers',         about: 'Edith Cavell' },
    { slug: 'remembrance', year: 1918, when: '1918',   name: 'Why we wear poppies',        about: 'The end of the First World War' },
    { slug: 'phones',      year: 1953, when: '1953',   name: 'The day the street watched telly', about: 'Phones, television and a Coronation' },
    { slug: 'homes',       year: 1955, when: '1955',   name: 'Washday!',                   about: 'Homes when great-grandparents were small' },
    { slug: 'school',      year: 1958, when: '1958',   name: 'Inkwells and milk',          about: 'A day at school long ago' },
    { slug: 'travel',      year: 1960, when: '1960',   name: 'All aboard the steam train', about: 'Getting about' },
    { slug: 'toys',        year: 1965, when: '1965',   name: 'The toy cupboard',           about: 'Toys then and now' },
    { slug: 'my-street',   year: 2026, when: 'Now',    name: 'Detective on your street',   about: 'Local history, wherever you live' }
  ];
  HD.LABS = [
    { slug: 'time-words', name: 'What came first?', about: 'Before, after, long ago' },
    { slug: 'clue-lab',   name: 'The clue lab',     about: 'How do we know?' }
  ];
  HD.stickers = HD.stickers || {};
  HD.placeOf = function (s) { return HD.PLACES.concat(HD.LABS).filter(function (p) { return p.slug === s; })[0]; };
})();
