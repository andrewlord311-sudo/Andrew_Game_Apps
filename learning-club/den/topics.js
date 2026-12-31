/* The ten Learning club topics. Each one lives at an object in the den (the "thing" id in art.js / den.js).
 * To make a topic playable later:
 *   1. write topics/<id>/<id>.js that sets Den.games.<id> = { open() {...}, done() {...} }
 *   2. add its <script> tag to index.html, and set ready: true here. Nothing else changes.
 * pdfPage: first page of its printable session in first-four-sessions.pdf, if it has one. */
Den.topics = [
  { id: 'locks', name: 'Locks and keys', q: 'How does a lock know its key?', thing: 'chest', ready: true, pdfPage: 1 },
  { id: 'rice', name: 'Rice', q: 'Where does rice come from?', thing: 'rice', ready: true, pdfPage: 3 },
  { id: 'moon', name: 'The Moon', q: 'Why does the Moon change shape?', thing: 'telescope', ready: true, pdfPage: 5 },
  { id: 'birds', name: 'Garden birds', q: 'Who visits our garden?', thing: 'birds', ready: true, pdfPage: 7 },
  { id: 'football', name: 'Football', q: 'What makes a ball bounce?', thing: 'football', ready: true, tryIt: 'bounce a ball!' },
  { id: 'bones', name: 'Bones', q: 'What is holding me up?', thing: 'dino', ready: true, tryIt: 'find your own bones!' },
  { id: 'lorry', name: 'The bin lorry', q: 'Where does our rubbish go?', thing: 'lorry', ready: true, tryIt: 'sort some clean rubbish!' },
  { id: 'bridges', name: 'Bridges', q: 'How can paper hold up a car?', thing: 'bridge', ready: true, tryIt: 'fold some paper!' },
  { id: 'puddles', name: 'Puddles', q: 'Where do puddles go?', thing: 'puddle', ready: true, tryIt: 'chalk round a puddle!' },
  { id: 'cartoons', name: 'Cartoons', q: 'How do drawings move?', thing: 'zoetrope', ready: true, tryIt: 'make a flip book!' },
];
