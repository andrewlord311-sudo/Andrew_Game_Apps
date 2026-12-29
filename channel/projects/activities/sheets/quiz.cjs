/* Every quiz question, for paper and for the screen. a: the right answer first. p: a picture for each answer. why: said after the answer.
   Facts come from the lines already checked for the two apps. */
exports.history = {
  easy: [
    { q: 'Which toy did you wind up with a key?', a: ['A tin robot', 'A teddy', 'Bricks'], p: ['h:st-toys', 'h:toys-teddy', 'h:toys-bricks'], why: 'A spring inside made it walk. It had no batteries.' },
    { q: 'What did Titanic hit?', a: ['An iceberg', 'A castle', 'A bus'], p: ['h:titanic-tip', 'h:ms-castle', 'h:ms-bus'], why: 'Most of an iceberg is hidden under the sea.' },
    { q: 'What do people wear to remember the war?', a: ['A poppy', 'A crown', 'A sock'], p: ['h:remembrance-poppy', 'h:queens-crown', 'h:tw-f-sock'], why: 'Poppies grew in the fields where soldiers had fought.' },
    { q: 'What helped a steam train to go?', a: ['Coal', 'Milk', 'Straw'], p: ['h:travel-heap', 'h:school-bottle', 'w:ri-gold'], why: 'Burning coal boiled the water to make steam.' },
    { q: 'What did Columbus travel in, long ago?', a: ['A sailing ship', 'A steam train', 'A car'], p: ['h:explorers-small', 'h:st-travel', 'h:ms-car'], why: 'Christopher Columbus set sail from Spain in 1492.' },
    { q: 'How did the first people get to the Moon?', a: ['In a rocket', 'On a bus', 'In a balloon'], p: ['h:ms-rocket', 'h:ms-bus', 'w:balloon'], why: 'That was in 1969.' },
    { q: 'What did Florence Nightingale carry at night?', a: ['A lantern', 'A telephone', 'A shovel'], p: ['h:nur-lamp', 'h:st-phones', 'h:travel-shovel'], why: 'People called her the Lady with the Lamp.' },
    { q: 'What was hidden under Parliament in 1605?', a: ['Barrels of gunpowder', 'A teddy', 'A train'], p: ['h:st-gunpowder', 'h:toys-teddy', 'h:st-travel'], why: 'There were thirty-six barrels.' },
    { q: 'Which one is the oldest?', a: ['A Roman temple', 'A steam train', 'A telephone'], p: ['h:ms-temple', 'h:st-travel', 'h:st-phones'], why: 'The Romans lived here nearly two thousand years ago.' },
    { q: 'What squeezed the water out on washday?', a: ['A mangle', 'A printing press', 'A post box'], p: ['h:homes-ask', 'h:words-ask', 'h:phones-pillar'], why: 'The two rollers squeezed the wet clothes flat.' }
  ],
  middle: [
    { q: 'What were most London houses made of in 1666?', a: ['Wood', 'Glass', 'Ice'], why: 'Wooden houses, squashed close together, burned fast.' },
    { q: 'Where did the Great Fire of London start?', a: ['In a bakery', 'In a school', 'On a ship'], why: 'It was Thomas Farriner’s bakery in Pudding Lane.' },
    { q: 'What did Samuel Pepys bury to keep it safe?', a: ['His cheese', 'His bed', 'His cat'], why: 'He wrote about it in his diary.' },
    { q: 'Who was the first person to walk on the Moon?', a: ['Neil Armstrong', 'Guy Fawkes', 'William Caxton'], why: 'It was in 1969.' },
    { q: 'What did the Wright brothers build?', a: ['An aeroplane', 'A castle', 'A telephone'], why: 'They called it the Flyer.' },
    { q: 'Which queen always wore black after her husband died?', a: ['Queen Victoria', 'Queen Elizabeth the First', 'Boudica'], why: 'Her husband was Prince Albert.' },
    { q: 'Mary Seacole opened a place to help soldiers. What was it called?', a: ['The British Hotel', 'The Monument', 'The Den'], why: 'It was a shop, a kitchen and a place to get help.' },
    { q: 'When is Bonfire Night?', a: ['The fifth of November', 'The first of May', 'Christmas Eve'], why: 'The plot was found on that night in 1605.' },
    { q: 'What did William Caxton bring to England?', a: ['A printing press', 'Potatoes', 'The first car'], why: 'Before that, books were copied by hand.' },
    { q: 'In the 1950s, what did children dip in the ink?', a: ['A pen', 'A biscuit', 'A computer mouse'], why: 'Their desks had a little pot called an inkwell.' }
  ],
  tricky: [
    { q: 'What is a century?', a: ['A hundred years', 'Ten years', 'A thousand years'], why: 'That is a hundred birthday candles.' },
    { q: 'Which came first?', a: ['The Romans in Britain', 'The Great Fire of London', 'The first aeroplane'], why: 'The Romans came long before the other two.' },
    { q: 'Why did people pull houses down in the Great Fire?', a: ['To make a gap', 'To find gold', 'To build a castle'], why: 'With a big enough gap, the fire had nothing to burn.' },
    { q: 'What did builders reuse in the walls of Colchester Castle?', a: ['Roman bricks', 'Plastic blocks', 'Old ships'], why: 'The bricks were already about a thousand years old.' },
    { q: 'Rosa Parks said no on a bus. What was wrong with the rule?', a: ['It treated Black people unfairly', 'It made the bus late', 'It cost too much'], why: 'Later, the top judges said the rule was against the law.' },
    { q: 'What did the suffragettes ask for?', a: ['Votes for women', 'Longer holidays', 'Free sweets'], why: 'Women could vote just the same as men from 1928.' },
    { q: 'Why were ships safer after Titanic?', a: ['There were enough lifeboats', 'They were painted red', 'They had more funnels'], why: 'Everybody had to have a place in a lifeboat.' },
    { q: 'Who invented the World Wide Web?', a: ['Tim Berners-Lee', 'Samuel Pepys', 'Orville Wright'], why: 'He made it free for everybody to use.' },
    { q: 'Who did Edith Cavell help?', a: ['Anybody who was hurt', 'Only her friends', 'Only kings and queens'], why: 'She helped hurt soldiers from both sides.' },
    { q: 'Which could be a real clue from 1666?', a: ['A diary', 'A photograph', 'A video'], why: 'Nobody had invented cameras yet.' }
  ]
};
exports.world = {
  easy: [
    { q: 'Which animal lives in Antarctica?', a: ['A penguin', 'A polar bear', 'A lion'], p: ['w:an-penguin', 'w:an-polarbear', 'w:an-lion'], why: 'Polar bears live at the other end of the world.' },
    { q: 'What do you need when it rains?', a: ['An umbrella', 'A sun hat', 'An ice cream'], p: ['w:wx-brolly', 'w:wx-hat', 'w:wx-ice'], why: 'Splash!' },
    { q: 'Which animal hangs from a branch in the rainforest?', a: ['A sloth', 'A zebra', 'A turtle'], p: ['w:an-sloth', 'w:an-zebra', 'w:an-turtle'], why: 'Sloths move very, very slowly.' },
    { q: 'What do people in La Paz ride up the hills?', a: ['A cable car', 'A whale', 'A slide'], p: ['w:q-cable', 'w:q-whale', 'w:q-slide'], why: 'Cable cars go high over the roofs.' },
    { q: 'What shows you which way to go?', a: ['A compass', 'A teapot', 'A kite'], p: ['w:ic-cp', 'w:q-teapot', 'w:q-kite'], why: 'It points north.' },
    { q: 'Which of these swims by the coral reef?', a: ['A clownfish', 'A giraffe', 'A jaguar'], p: ['w:an-clownfish', 'w:an-giraffe', 'w:an-jaguar'], why: 'Lots of sea creatures share the reef.' },
    { q: 'How do lots of people get around Lagos?', a: ['In a yellow bus', 'On a sledge', 'On a zebra'], p: ['w:la-bus', 'w:q-sledge', 'w:an-zebra'], why: 'The yellow buses are called danfos.' },
    { q: 'What grows in the watery steps on the hill?', a: ['Rice', 'Ice cream', 'Biscuits'], p: ['w:ri-gold', 'w:wx-ice', 'm:biscuit'], why: 'It is ready to cut when it turns gold.' },
    { q: 'Which tree is in winter?', a: ['No leaves', 'Pink blossom', 'Falling leaves'], p: ['w:wx-tree-winter', 'w:wx-tree-spring', 'w:wx-tree-autumn'], why: 'Many trees lose all their leaves in winter.' },
    { q: 'What helped sailors find the islands at night?', a: ['The stars', 'Traffic lights', 'A cat'], p: ['w:q-stars', 'w:q-lights', 'w:q-cat'], why: 'They sailed towards a bright star.' }
  ],
  middle: [
    { q: 'How many continents are there?', a: ['Seven', 'Three', 'Twenty'], why: 'Africa, Asia, Europe, North America, South America, Oceania and Antarctica.' },
    { q: 'Which is the biggest continent?', a: ['Asia', 'Europe', 'Oceania'], why: 'Oceania is the smallest.' },
    { q: 'Which is the biggest ocean?', a: ['The Pacific Ocean', 'The Arctic Ocean', 'The Indian Ocean'], why: 'The Arctic Ocean is the smallest.' },
    { q: 'What is the capital city of England?', a: ['London', 'Cardiff', 'Edinburgh'], why: 'London is the capital of the whole United Kingdom too.' },
    { q: 'What is the capital city of Scotland?', a: ['Edinburgh', 'Belfast', 'London'], why: 'Belfast is the capital of Northern Ireland.' },
    { q: 'Why do the zebras in Kenya walk so far?', a: ['To find fresh grass', 'To see the snow', 'To go to the beach'], why: 'They follow the rain, because rain makes the grass grow.' },
    { q: 'What is coral made of?', a: ['Tiny animals', 'Glass', 'Flowers'], why: 'Coral is alive.' },
    { q: 'What carved the Grand Canyon?', a: ['A river', 'A digger', 'A giant spoon'], why: 'It took millions of years.' },
    { q: 'Which way does water run on a hill?', a: ['Down', 'Up', 'It stays at the top'], why: 'That is how the rice fields fill, one after another.' },
    { q: 'How do penguins keep warm in the wind?', a: ['They take turns in the middle', 'They light a fire', 'They fly away'], why: 'Everybody gets a turn. That is fair!' }
  ],
  tricky: [
    { q: 'If north is at the top of the map, where is east?', a: ['On the right', 'On the left', 'At the bottom'], why: 'West is on the left and south is at the bottom.' },
    { q: 'What do we call the line round the middle of the Earth?', a: ['The Equator', 'The North Pole', 'The seaside'], why: 'It goes right through Kenya.' },
    { q: 'Which four countries make the United Kingdom?', a: ['England, Scotland, Wales and Northern Ireland', 'England, France, Spain and Italy', 'Scotland, Wales, Norway and Iceland'], why: 'Each one has its own capital city.' },
    { q: 'Which sea is between England and France?', a: ['The English Channel', 'The Irish Sea', 'The Pacific Ocean'], why: 'The Irish Sea is on the other side, by Ireland.' },
    { q: 'Why do we have day and night?', a: ['The Earth turns', 'The Sun switches off', 'The Moon covers the Sun'], why: 'One turn is one whole day.' },
    { q: 'What warms most homes in Iceland?', a: ['Hot water from under the ground', 'A giant kettle', 'The northern lights'], why: 'The rocks deep down are very hot.' },
    { q: 'What is on the list called the key of a map?', a: ['What the little pictures mean', 'The price of the map', 'The weather today'], why: 'A blue patch might mean a lake.' },
    { q: 'Scientists drill into the ice in Antarctica. Where is the oldest ice?', a: ['Deep down at the bottom', 'On the top', 'In an ice lolly'], why: 'New snow lands on top.' },
    { q: 'Where do wild axolotls live?', a: ['Near Mexico City', 'In London', 'In Antarctica'], why: 'There are not many left, so people are trying to help them.' },
    { q: 'What does a map show?', a: ['A place from above', 'A place from underneath', 'What happened yesterday'], why: 'From above, a house is all roof.' }
  ]
};
exports.landmarks = {
  easy: [
    { q: 'Which one is the Eiffel Tower?', a: ['This one', 'This one', 'This one'], p: ['w:st-eiffel', 'w:st-pisa', 'w:sp-pole'], why: 'It is in Paris, in France.' },
    { q: 'Which building was made for a pharaoh?', a: ['A pyramid', 'A windmill', 'An opera house'], p: ['w:st-pyramids', 'w:st-windmills', 'w:st-sydney'], why: 'Pharaohs were kings of Egypt.' },
    { q: 'What turns the sails of a windmill?', a: ['The wind', 'A hamster', 'An engine'], p: ['w:q-wind', 'w:q-hamster', 'w:q-engine'], why: 'The wind pushes the sails round.' },
    { q: 'Who has a stripy tail and lives in Madagascar?', a: ['A lemur', 'A polar bear', 'A tortoise'], p: ['w:ba-lemur', 'w:an-polarbear', 'w:ga-t1'], why: 'Lemurs love the morning sun.' },
    { q: 'Which animal carries loads in Peru?', a: ['A llama', 'A penguin', 'A cow'], p: ['w:mp-llama', 'w:an-penguin', 'w:wm-cow'], why: 'Llamas nibble the grass too.' },
    { q: 'Which beak is best for cracking hard seeds?', a: ['A strong beak', 'A thin beak', 'A long beak'], p: ['w:ga-f0', 'w:ga-f1', 'w:ga-f2'], why: 'A beak suits the food it eats.' },
    { q: 'What do polar bears wait for at Churchill?', a: ['Ice on the sea', 'A bus', 'A coat'], p: ['w:q-ice', 'w:q-bus', 'w:q-coat'], why: 'They walk out on the ice to find food.' },
    { q: 'Which shape has six sides?', a: ['This one', 'This one', 'This one'], p: ['w:q-hex', 'w:q-tri', 'w:q-round'], why: 'It is a hexagon.' },
    { q: 'What makes a rainbow?', a: ['Sun and water drops', 'A tin of paint', 'The Moon and a sock'], p: ['w:q-sundrop', 'w:q-paint', 'w:q-moonsock'], why: 'You can see lots of rainbows at Victoria Falls.' },
    { q: 'How did Great Wall guards send a message?', a: ['With fire', 'With a phone', 'With a penguin'], p: ['w:q-fire', 'w:q-phone', 'w:q-penguin'], why: 'The guards on the next tower saw the fire and the smoke.' }
  ],
  middle: [
    { q: 'Which city has the Eiffel Tower?', a: ['Paris', 'London', 'Rome'], why: 'Paris is the capital city of France.' },
    { q: 'Which country has the pyramids at Giza?', a: ['Egypt', 'China', 'Canada'], why: 'Egypt is in Africa.' },
    { q: 'What is the highest mountain in the world?', a: ['Mount Everest', 'Ben Nevis', 'Uluru'], why: 'Ben Nevis is the highest in the UK.' },
    { q: 'Which country gave the Statue of Liberty as a present?', a: ['France', 'Egypt', 'Australia'], why: 'She came by ship, in more than two hundred boxes.' },
    { q: 'Why does the Tower of Pisa lean?', a: ['The ground was soft', 'It was very windy', 'It was tired'], why: 'The soft ground sank under one side.' },
    { q: 'What is the Great Wall of China for?', a: ['Keeping enemies out', 'Keeping the sea out', 'Growing flowers'], why: 'Guards watched from its towers.' },
    { q: 'What moves a ship up in a canal lock?', a: ['Water filling the lock', 'A lift', 'Lots of birds'], why: 'The ship floats up on the water.' },
    { q: 'Where does a baobab tree keep its water?', a: ['In its trunk', 'In its flowers', 'In a bucket'], why: 'It saves water for the dry time.' },
    { q: 'How did people make Petra?', a: ['They carved it out of rock', 'They built it with bricks', 'They made it from sand'], why: 'They began at the top.' },
    { q: 'Which of these did nature make?', a: ['The Giant’s Causeway', 'The Taj Mahal', 'The Panama Canal'], why: 'Hot lava cooled and cracked into columns.' }
  ],
  tricky: [
    { q: 'You are standing at the South Pole. Which way can you walk?', a: ['Only north', 'Only south', 'North, south, east or west'], why: 'You cannot go any further south.' },
    { q: 'What does the Eiffel Tower do on a very hot day?', a: ['It grows a tiny bit', 'It melts', 'It turns green'], why: 'Iron gets a tiny bit bigger when it is warm.' },
    { q: 'Why is the Statue of Liberty green?', a: ['Copper turns green in the air and rain', 'She was painted green', 'She is covered in grass'], why: 'She was shiny brown when she was new.' },
    { q: 'How did Mount Everest get so high?', a: ['Two pieces of land pushed together', 'People piled up rocks', 'It fell from the sky'], why: 'It is still going up, very slowly.' },
    { q: 'What do we call it when two sides match?', a: ['Symmetry', 'Geography', 'Gravity'], why: 'The Taj Mahal is a good example.' },
    { q: 'Why does Uluru seem to change colour?', a: ['The light changes', 'People paint it', 'It gets cold'], why: 'It glows red when the sun goes down.' },
    { q: 'Why do ships use the Panama Canal?', a: ['It is much shorter than going round South America', 'The water is warmer', 'To see the Pyramids'], why: 'It saves them a very long journey.' },
    { q: 'How do scientists think the moai may have been moved?', a: ['Rocked along with ropes', 'Carried by birds', 'Pulled by a lorry'], why: 'They tested the idea with a big copy, and it worked.' },
    { q: 'What shape did all the Sydney Opera House roofs come from?', a: ['One round ball', 'A box', 'A cone'], why: 'Each roof is like a piece of the same ball.' },
    { q: 'Which people have looked after Uluru for thousands of years?', a: ['The Anangu', 'The Incas', 'The pharaohs'], why: 'It is a very special place to them.' }
  ]
};
exports.maths = {
  easy: [
    { q: 'Which picture shows three?', a: ['Three', 'Two', 'Five'], n: [['m:shell-scallop', 3], ['m:shell-scallop', 2], ['m:shell-scallop', 5]], why: 'Count them: one, two, three.' },
    { q: 'Which shape is a circle?', a: ['This one', 'This one', 'This one'], p: ['m:shape-circle', 'm:shape-square', 'm:shape-triangle'], why: 'A circle is round, with no corners.' },
    { q: 'What number comes after 7?', a: ['8', '6', '9'], why: 'Six, seven, eight.' },
    { q: 'Which one has the most?', a: ['Six', 'Four', 'One'], n: [['m:fish-herring', 6], ['m:fish-herring', 4], ['m:fish-herring', 1]], why: 'Six is more than four, and more than one.' },
    { q: 'Two Bobs and one more Bob. How many now?', a: ['3', '2', '4'], why: 'Two and one makes three.' },
    { q: 'Five biscuits. Dollop eats one. How many are left?', a: ['4', '5', '6'], why: 'One fewer than five is four.' },
    { q: 'Red, blue, red, blue, red. What comes next?', a: ['Blue', 'Red', 'Green'], why: 'The pattern goes red, blue, over and over.' },
    { q: 'What is double 2?', a: ['4', '2', '5'], why: 'Two and two makes four.' },
    { q: 'What goes with 6 to make 10?', a: ['4', '3', '5'], why: 'Six and four makes ten.' },
    { q: 'Six biscuits for two friends. How many each, to be fair?', a: ['3', '2', '4'], why: 'Three each is fair. Three and three makes six.' }
  ],
  middle: [
    { q: 'What is 7 + 5?', a: ['12', '11', '13'], why: 'Seven and three makes ten. Two more makes twelve.' },
    { q: 'What is 15 − 6?', a: ['9', '8', '11'], why: 'Take five to get to ten, then one more.' },
    { q: 'What number is one less than 60?', a: ['59', '61', '50'], why: 'Fifty-nine, then sixty.' },
    { q: 'Count in fives: 5, 10, 15, 20. What is next?', a: ['25', '21', '30'], why: 'Five more than twenty is twenty-five.' },
    { q: 'What goes in the gap? 13 + ? = 20', a: ['7', '6', '8'], why: 'Three and seven makes ten, so thirteen and seven makes twenty.' },
    { q: 'What is half of 8?', a: ['4', '2', '6'], why: 'Four and four makes eight.' },
    { q: 'The long hand points to 12. The short hand points to 3. What time is it?', a: ['3 o’clock', '12 o’clock', 'Half past 3'], why: 'The short hand tells you the hour.' },
    { q: 'Which coin is worth the most?', a: ['20p', '10p', '5p'], p: ['m:coin-20p', 'm:coin-10p', 'm:coin-5p'], why: 'A coin’s number tells you, not its size.' },
    { q: 'Four boats with 2 Bobs in each. How many Bobs?', a: ['8', '6', '4'], why: 'Two, four, six, eight.' },
    { q: 'How many equal parts are there when you cut a cake into quarters?', a: ['4', '2', '3'], why: 'Four equal parts make the whole cake.' }
  ],
  tricky: [
    { q: 'How many tens are in 74?', a: ['7', '4', '11'], why: '74 is seven tens and four ones.' },
    { q: 'What is 36 + 20?', a: ['56', '38', '46'], why: 'Three tens and two tens makes five tens.' },
    { q: 'What is 52 − 7?', a: ['45', '55', '44'], why: 'Take two to get to fifty, then five more.' },
    { q: 'Which is true?', a: ['48 < 84', '48 > 84', '48 = 84'], why: '48 is less than 84. It has fewer tens.' },
    { q: 'What is 6 × 5?', a: ['30', '25', '11'], why: 'Count in fives, six times.' },
    { q: '20 shells shared between 2 friends. How many each?', a: ['10', '18', '5'], why: 'Two tens make twenty.' },
    { q: 'What is a quarter of 12?', a: ['3', '6', '4'], why: 'Share twelve into four equal groups. Three in each.' },
    { q: 'The long hand points to 3. What does that mean?', a: ['Quarter past', 'Quarter to', 'Half past'], why: 'It has gone a quarter of the way round.' },
    { q: 'You buy a shell for 35p and pay with 50p. How much change?', a: ['15p', '25p', '85p'], why: 'From 35 up to 50 is fifteen.' },
    { q: 'How many flat faces does a cube have?', a: ['6', '4', '8'], why: 'Think of a dice: one to six.' }
  ]
};
