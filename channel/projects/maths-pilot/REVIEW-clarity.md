# Is it obvious what to do? (23 December 2026)

Andrew played the games: "It looks beautiful. It is not obvious what you have to do for each game. The intro section to each game isn't really helping."

## Round 1: blind check, before any change. FAIL
Three fresh reviewers (AI, standing in for a five-year-old who can't read) saw only screenshots in order: cover, intro pictures, first question of each new task. No names, notes or sound. "Sure" means they were sure; **right?** is my comparison with the real task.

| Game | Task (stop) | What they thought | Sure? | Right? |
|---|---|---|---|---|
| All Aboard | dots (1) | put yellow ones on, "maybe two" | guessing | Yes, but not when to stop |
| | numeral / 17 (5) | fill the boat; two boats | guessing | No: number missed |
| | porthole (1, 5) | "bang a drum?" | no idea | No |
| | foghorn (5) | listen, put that many | guessing | Yes |
| | tens and ones (11, 22) | "make boats come" | no idea | No |
| | two ways (22) | press the yellow button | no idea | No |
| Build a Boat | fit (2) | fill the hole | sure | Yes |
| | fetch a shape (15, 32) | pick the one the voice says | guessing | Only with sound |
| | mirror (32) | copy the squares | guessing | No: copied, not mirrored |
| | prints, count, sort (32) | press something pointy | no idea | No |
| Mend the Jetty | pattern (3) | fill the gaps | no idea which | Half |
| | missing number (9, 10, 16, 23) | missing number | fairly sure | Yes |
| | fog, before and after (9, 23) | any board | no idea | No |
| | turning flag (23) | next flag | guessing | Yes |
| Who's Hiding | hide (4, 7) | "who's under there?" | no idea | Half: not how to answer |
| | sums, boats (12, 25) | tap the head shapes | no idea | No |
| | next ten (25) | fill the empty seats | guessing | Yes |
| Two Ropes | more (6) | pick the bigger lot | guessing | Yes |
| | make it level (6, 14) | flatten the rope | guessing | Yes |
| | least, order, signs, sums (14, 24) | "pick a heap?" | no idea | No |
| Fair Shares | share, double (8, 18) | same biscuits each | guessing | Yes |
| | groups, rows (18) | fill holes | guessing | Half |
| | the seven table tasks (29) | "press a sign button" | no idea | No |
| Fill and Sail | add (13) | get them all on the boat | guessing | Half: no idea a number was wanted |
| | take, missing, three (13, 26) | "already moved?" | no idea | No |
| Cut the Cake | cut (19) | cut like the card | guessing | Yes |
| | compare (19) | the biggest piece | guessing | Half |
| | sets, ribbon, write, cover (19, 30) | press buttons | no idea | No |
| Shell Shop | which is worth more (17) | pick a coin | guessing | Half |
| | pay (28) | fill the holes with coins | guessing | Yes |
| | two things, change (28) | random coins | no idea | No |
| Lighthouse Clock | order the day (21) | day pictures in order | fairly sure | Yes |
| | yesterday, tomorrow (21) | "a writing puzzle" | no idea | No |
| | set the hands (21, 31) | move the hands to 11 | guessing | Half |
| | lengths, facts (31) | small to big; count the marks | guessing | Half |
| Turn and Go | buoy (20) | touch the rock | guessing | No |
| | move, turn (20) | big arrow card, "nowhere to go" | guessing | No |
| | route (33) | get to the chest | goal sure, how not | Half |
| Catch of the Day | sort, then charts (34) | sort fish onto friends | fairly sure | Half: never saw there was a question |

**What the intros taught:** a rule or a joke ("be fair", "too many tips the raft", "the bird has a bucket"), never a touch. Fill and Sail's was the most useful. Two were a little sad.

## The common cause
The same three things in all twelve, so it is the shared start of a game, not the games:
1. **Nobody shows the move.** The intro is a story on a different picture; the real buttons are first seen when it is already the child's turn.
2. **Nothing shows what is wanted, or what "finished" is.** The bell is never seen being used.
3. **A new kind of task arrives with no introduction at all.** The story plays once per stop, but the task changes up to seven times inside one.

## The fix, in the shared code
Before every new kind of task: **Watch me** (the hand does one whole turn on the real screen: rings what is wanted, makes each move, rings the two things that now match, rings the bell, cheer), then **Your turn** (the child does that same turn, the hand showing each next move), then the round, alone. "Skip" is always there while watching, and a "Show me again" eye button always there while playing. The story intros are gone.

## Round 2 (All Aboard, new reviewer)
The goal was known in 5 of 7 tasks. Faults found and fixed: two hands on the porthole, no count for the foghorn, wordy cards for "two ways", the count and the hand covering things.

## Round 3 (seven games, 75 tasks, two new reviewers, pictures only)
Early tasks were read at once. Three causes behind most of the doubts, all fixed in the shared code:
- **The first question alone was often the odd one out** (0 + 10, one biscuit for two, nothing hidden). It now looks like the turn just shown, with another answer.
- **The hint hand came at once and hovered over a wrong answer.** It now stays away until the child has had time to think.
- **Single faults:** a yellow block over the cake comparison; the dial counting down 9, 8, 7; cm and pence shown with a different kind of sum from the ones that follow; tiny two-ways cards; crosses in five places (our rule is none), two of them red.

## Final check: all twelve games, reviewers who had not seen them (23 Dec 2026)
Pictures only, no sound, no names. Each reviewer watched a turn, then said what they would do on a new question alone. I compared that with the real answer.

| Game | Right alone | What still made them unsure |
|---|---|---|
| All Aboard, Mend the Jetty, Who's Hiding, Shell Shop | 29 of 30 | the word "six" (reading it is the task); two ways |
| Turn and Go, Fill and Sail, Fair Shares | 32 of 32 | < and > signs; choosing × or ÷ |
| Two Ropes | 14 of 14 | < and > signs |
| Build a Boat | 14 of 14 | naming a shape needs the voice |
| Lighthouse Clock | 14 of 14 (11 at first) | "25 to 5" is words only |
| Cut the Cake | 13 of 13 (11 at first) | fractions of a ribbon |
| Catch of the Day | 9 of 10 (7 at first) | half crates in a picture chart |
| **All** | **125 of 127** | |

- Where a task was changed after a wrong answer, a new reviewer tried it again and the later answer is counted.
- **Be careful with this number.** The reviewers are helpers pretending to be children, looking at still pictures. They were often "guessing" even when right, and most still gave an overall "fail" for a child with no sound. No real child has played it.
- Changed after this check began: clock to copy much bigger; "not this way" sign on the old cake; smooth bars for "how many more"; only three fish to sort after the first question; fog shows that count in tens or on from 20.
- maths-checker: every sum and answer in the 127 shows was right. It found that touching the screen hid the hand during "Watch me"; fixed.
