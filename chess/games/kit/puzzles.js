// Written by make_puzzles.js. Do not edit by hand.
const PUZZLES = {
 "snack": [
  {
   "fen": "3R4/7k/3n4/8/5K2/8/8/8 w - - 0"
  },
  {
   "fen": "8/8/8/2p5/8/K7/4B3/1k3r2 w - - 0"
  },
  {
   "fen": "8/8/3n3R/8/K1p5/6k1/7b/8 w - - 0"
  },
  {
   "fen": "8/5k2/1n4p1/1Q3p2/8/5K2/8/2r5 w - - 0"
  },
  {
   "fen": "8/1p4k1/3r4/1b5K/4N3/8/1p6/8 w - - 0"
  },
  {
   "fen": "8/6nB/8/3k4/rQ5p/8/5p2/7K w - - 0"
  },
  {
   "fen": "8/3kp3/1p1q3N/1p2R3/8/7K/3b4/8 w - - 0"
  },
  {
   "fen": "7R/2K5/Q7/8/b5n1/3N1r2/kpp4p/8 w - - 0"
  }
 ],
 "safe": [
  {
   "fen": "4b3/4K3/8/8/1R6/k7/8/8 w - - 0"
  },
  {
   "fen": "8/1r6/1B6/4K3/8/2k5/8/8 w - - 0"
  },
  {
   "fen": "8/6p1/r7/3K4/8/N7/8/k7 w - - 0"
  },
  {
   "fen": "8/8/8/2K1n3/5k2/3Q4/p7/8 w - - 0"
  },
  {
   "fen": "8/1R3K2/8/8/1p6/k4P2/4b3/8 w - - 0"
  },
  {
   "fen": "8/1KQ5/2p1p3/2N5/2k5/8/8/6b1 w - - 0"
  },
  {
   "fen": "8/8/8/p5n1/B3R2K/2k5/1pP5/8 w - - 0"
  },
  {
   "fen": "8/8/1K4kp/7p/Q6b/3r3N/8/5R2 w - - 0"
  }
 ],
 "check": [
  {
   "fen": "8/8/8/K7/8/8/7R/1k6 w - - 0"
  },
  {
   "fen": "8/8/1k5B/8/8/3p1K2/8/8 w - - 0"
  },
  {
   "fen": "8/8/7Q/3K4/4pp2/8/3k4/8 w - - 0"
  },
  {
   "fen": "8/5k2/8/7p/2N1pK2/8/8/8 w - - 0"
  },
  {
   "fen": "8/8/2p3pB/8/p6k/8/5RK1/8 w - - 0"
  },
  {
   "fen": "K7/8/8/4k3/4p3/2r3pQ/8/8 w - - 0"
  },
  {
   "fen": "8/K3N3/1p6/3B4/k7/8/6p1/r7 w - - 0"
  },
  {
   "fen": "8/8/5p2/6k1/7p/1K4N1/6p1/4qR2 w - - 0"
  }
 ],
 "save": [
  {
   "fen": "8/8/8/3k4/4rK2/8/8/8 w - - 0",
   "goal": "move",
   "checker": 36
  },
  {
   "fen": "8/4b3/8/8/8/2K1r3/8/7k w - - 0",
   "goal": "move",
   "checker": 44
  },
  {
   "fen": "8/7k/1R2r3/8/8/4K3/8/8 w - - 0",
   "goal": "take",
   "checker": 20
  },
  {
   "fen": "3qK3/8/8/5B2/8/8/1k6/8 w - - 0",
   "goal": "take",
   "checker": 3
  },
  {
   "fen": "1k4r1/8/8/1p6/8/R7/6K1/8 w - - 0",
   "goal": "block",
   "checker": 6
  },
  {
   "fen": "7B/8/4r1K1/7P/2k4p/8/8/8 w - - 0",
   "goal": "block",
   "checker": 20
  },
  {
   "fen": "2k5/8/8/2p5/1q1r4/3K4/N6R/8 w - - 0",
   "goal": "any",
   "checker": 35
  },
  {
   "fen": "8/1P6/5b1K/2R3qB/7k/7r/2p2P2/8 w - - 0",
   "goal": "any",
   "checker": 30
  }
 ],
 "mate": [
  {
   "fen": "4k3/6R1/1R6/4K3/8/8/8/8 w - - 0"
  },
  {
   "fen": "8/2K5/k7/8/8/8/2Q5/8 w - - 0"
  },
  {
   "fen": "8/7p/8/2R5/p7/5K1k/7p/8 w - - 0"
  },
  {
   "fen": "1Q6/7p/4r3/2p3p1/4B3/8/8/4K1k1 w - - 0"
  },
  {
   "fen": "6k1/6pr/3QN3/8/8/3p2K1/1p6/8 w - - 0"
  },
  {
   "fen": "5R2/8/8/6B1/8/1pK4p/p7/1k6 w - - 0"
  },
  {
   "fen": "6Nk/5K2/4R3/8/2p5/3r3p/8/8 w - - 0"
  },
  {
   "fen": "2k1K3/q7/8/3Q4/7p/p7/5pr1/1R6 w - - 0"
  }
 ]
};
