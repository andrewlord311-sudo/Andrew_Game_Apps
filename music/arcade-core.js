        /* ======================================================================
           ACTIVE MUSIC GAME REGISTRY
           ----------------------------------------------------------------------
           Add, modify, or update game listings below. Make sure paths match 
           exactly.
           ====================================================================== */
        // Games that have a published video. The PUBLIC arcade (arcade.html) lists only these; the full
        // arcade (music_arcade.html, for teacher/testing devices) lists everything. Add a file name here
        // the day its video goes live.
        const PUBLISHED = ['name_that_part.html', 'line_and_space_safari.html', 'alphabet_elevator.html', 'higher_lower_same.html', 'beat_tapper.html', 'black_key_patterns.html', 'left_right_high_low.html', 'c_hunt.html', 'octave_hunt.html', 'fill_the_bar.html', 'note_ladder.html', 'step_or_skip.html', 'note_lengths.html', 'space_face.html', 'together_or_one_by_one.html', 'ti_ti_beats.html', 'finger_numbers.html', 'twinkle_left_hand.html', 'build_the_chord.html', 'semitone_or_tone.html', 'sharp_or_flat.html', 'draw_the_tune.html', 'landmark_g.html', 'sound_or_shh.html'];

        const GAMES = [
            {
                title: "Line & Space Safari",
                description: "Help Melody and Barnaby sort notes! Perfect for visual training on whether notes sit on a line or cozy in a space.",
                emoji: "🦒",
                color: "#f97316", // Orange accent
                file: "line_and_space_safari.html",
                comingSoon: false
            },
            {
                title: "Stave Explorer",
                description: "Learn notes step-by-step from Middle C onwards. Featuring progressive levels, health hearts, and treble vs bass staves.",
                emoji: "🎼",
                color: "#10b981", // Green accent
                file: "stave_explorer_game.html",
                comingSoon: false
            },
            {
                title: "Find the piano note",
                description: "Locate the note on a piano keyboard.",
                emoji: "🎹",
                color: "#ec4899", // Pink accent
                file: "stave_piano_explorer.html",
                comingSoon: false
            },
            {
                title: "Alphabet Elevator",
                description: "Ride the elevator through the music alphabet - only 7 letters, A to G, then it loops right back round!",
                emoji: "🔤",
                color: "#14b8a6", // Teal accent
                file: "alphabet_elevator.html",
                comingSoon: false
            },
            {
                title: "Black Key Patterns",
                description: "Spot the black keys in their cozy groups of two and three to find your way around the keyboard.",
                emoji: "🎹",
                color: "#06b6d4", // Cyan accent
                file: "black_key_patterns.html",
                comingSoon: false
            },
            {
                title: "Left, Right, High, Low",
                description: "Which hand is which? Left hand plays the low sounds, right hand plays the high sounds. Look, listen and tap!",
                emoji: "🖐️",
                color: "#7c3aed", // Purple accent (right hand colour)
                file: "left_right_high_low.html",
                comingSoon: false
            },
            {
                title: "Fill the Bar",
                description: "A bar (or measure) holds four beats. Count in with the numbers, find the missing beat, and tell when a bar is full!",
                emoji: "🥁",
                color: "#f59e0b", // Amber accent
                file: "fill_the_bar.html",
                comingSoon: false
            },
            {
                title: "Note Ladder: Middle C",
                description: "Rung 1 of the Note Ladder: find Middle C on the stave (just below treble, just above bass) and on the keyboard.",
                emoji: "🪜",
                color: "#14b8a6", // Teal accent
                file: "note_ladder.html",
                comingSoon: false
            },
            {
                title: "C Hunt",
                description: "Find C (just below a group of two black keys) and F (just below a group of three) on the keyboard.",
                emoji: "🔍",
                color: "#84cc16", // Lime accent
                file: "c_hunt.html",
                comingSoon: false
            },
            {
                title: "Octave Hunt",
                description: "Find every C and every F on the keyboard, then spot the octaves between them: the same note, higher and lower.",
                emoji: "🎼",
                color: "#0d9488", // Teal accent (the C colour in the videos)
                file: "octave_hunt.html",
                comingSoon: false
            },
            {
                title: "Clef Detective",
                description: "Put on your detective hat and crack the case - is it a treble clef or a bass clef?",
                emoji: "🕵️",
                color: "#6366f1", // Indigo accent
                file: "clef_detective.html",
                comingSoon: false
            },
            {
                title: "Finger Number Fun",
                description: "Thumb is 1, pinky is 5 - match the finger number to the right key on the keyboard.",
                emoji: "🖐️",
                color: "#d946ef", // Fuchsia accent
                file: "finger_numbers.html",
                comingSoon: false
            },
            {
                title: "Twinkle, Twinkle: left hand",
                description: "Play the whole tune with five fingers of your left hand, with one note for the right. Meet your fingers, follow the glow, read the numbers, then play from memory.",
                emoji: "⭐",
                color: "#0ea5e9", // Sky blue accent
                file: "twinkle_left_hand.html",
                comingSoon: false
            },
            {
                title: "Semitone or Tone?",
                description: "Next-door keys are a semitone, one key between is a tone. Listen, spot E-F and B-C, then find the next key.",
                emoji: "🎹",
                color: "#7c3aed", // Purple accent (the tone in the video)
                file: "semitone_or_tone.html",
                comingSoon: false
            },
            {
                title: "Build the Chord",
                description: "Harmony's chord: build the C major chord from C, E and G, pick the three notes, then spot the real chord on the stave.",
                emoji: "🎵",
                color: "#c026d3", // Fuchsia accent (Harmony)
                file: "build_the_chord.html",
                comingSoon: false
            },
            {
                title: "Sharp or Flat?",
                description: "Name the black keys: a sharp is one semitone higher, a flat one semitone lower. Listen, name it, then find it.",
                emoji: "♯",
                color: "#f59e0b", // Amber accent (sharps; flats are purple)
                file: "sharp_or_flat.html",
                comingSoon: false
            },
            {
                title: "Draw the Tune",
                description: "Every tune has a shape. Hear it and name it, draw it with your finger, then make a tune with the shape you are asked for.",
                emoji: "✏️",
                color: "#0d9488", // Teal accent (the up shape in the video)
                file: "draw_the_tune.html",
                comingSoon: false
            },
            {
                title: "Note Ladder: Landmark G",
                description: "The treble clef curls round G. Tap the G line, then name notes on the stave and keys: is it G?",
                emoji: "🪜",
                color: "#0d9488", // Teal accent, like Note Ladder
                file: "landmark_g.html",
                comingSoon: false
            },
            {
                title: "Sound or Shh?",
                description: "A rest is a Shh, but we still count it! Spot the notes and the rests, find the silent beat, and decide if the bar is full.",
                emoji: "🤫",
                color: "#7c3aed", // Purple, like the rest
                file: "sound_or_shh.html",
                comingSoon: false
            },
            {
                title: "Note Ladder: Climb the Ladder",
                description: "Every C has the same name! Tap all the Cs on the keys, spot them on the stave, and count them up the piano.",
                emoji: "🪜",
                color: "#0d9488", // Teal accent, like Note Ladder
                file: "climb_the_ladder.html",
                comingSoon: false
            },
            {
                title: "How Far Apart?",
                description: "Count the letters, starting on the one you stand on, to tell a second, a third and a fifth, on the stave and on the keys.",
                emoji: "↔️",
                color: "#7c3aed", // Purple
                file: "how_far_apart.html",
                comingSoon: false
            },
            {
                title: "Fill the Waltz Bar",
                description: "Count 1, 2, 3 and fill the bar! A waltz bar has three beats: crotchets and minims have to add up to 3.",
                emoji: "💃",
                color: "#be185d", // Purple
                file: "fill_the_waltz_bar.html",
                comingSoon: false
            },
            {
                title: "Build the Scale",
                description: "Climb the C major scale, spot tones and semitones, then build a major scale from any note with the pattern.",
                emoji: "🪜",
                color: "#7c3aed", // Purple
                file: "build_the_scale.html",
                comingSoon: false
            },
            {
                title: "Decode the Time Signature",
                description: "Crack the code at the start of the music: how many beats in a bar, and what kind of beat? Meet 4/4 and 3/4.",
                emoji: "🔢",
                color: "#0d9488", // Teal
                file: "decode_the_time_signature.html",
                comingSoon: false
            },
            {
                title: "Home or Away? (HARD)",
                description: "A harder game! Hear a little cadence: did the music come home or stay away? Perfect, plagal, imperfect and interrupted.",
                emoji: "🏠",
                color: "#b45309", // Amber
                file: "home_or_away.html",
                comingSoon: false
            },
            {
                title: "Ledger Line Climb",
                description: "Notes too high or too low for the stave borrow a tiny extra line. Name the notes on ledger lines, from Middle C up to C and down to A.",
                emoji: "🧗",
                color: "#ea580c", // Orange
                file: "ledger_line_climb.html",
                comingSoon: false
            },
            {
                title: "Play the Scale",
                description: "Play the C major scale with the right fingers! Thumb is 1, and after E the thumb tucks under to play F. Ivory the panda helps.",
                emoji: "🎹",
                color: "#0d9488", // Teal
                file: "play_the_scale.html",
                comingSoon: false
            },
            {
                title: "Down the Scale",
                description: "Come back down the C major scale! Five fingers down to the thumb, then finger 3 crosses over. Ivory the panda helps.",
                emoji: "🐼",
                color: "#2563eb", // Blue
                file: "down_the_scale.html",
                comingSoon: false
            },
            {
                title: "Skip and Move",
                description: "Miss a note out with fingers 1, 3 and 5, then lift your hand and move it up. Ivory the panda helps.",
                emoji: "🖐️",
                color: "#7c3aed", // Purple
                file: "skip_and_move.html",
                comingSoon: false
            },
            {
                title: "Left Hand's Turn",
                description: "Your left hand plays C, E and G, moves up, then both hands take turns.",
                emoji: "🤚",
                color: "#2563eb", // Blue
                file: "left_hand_turn.html",
                comingSoon: false
            },
            {
                title: "Beat Tapper",
                description: "Feel the beat! Tap along with the drum, keep the beat going when it stops, and decide: steady or wobbly?",
                emoji: "🥁",
                color: "#f59e0b", // Amber accent
                file: "beat_tapper.html",
                comingSoon: false
            },
            {
                title: "Higher, Lower or Same?",
                description: "Compare two notes on the stave and decide: is the second one higher, lower, or just the same?",
                emoji: "↕️",
                color: "#f43f5e", // Rose accent
                file: "higher_lower_same.html",
                comingSoon: false
            },
            {
                title: "Name That Part",
                description: "Something on the stave is glowing - is it the stave, the clef, a note, a line, a space or a ledger line? Name it!",
                emoji: "🏷️",
                color: "#ca8a04", // Amber accent
                file: "name_that_part.html",
                comingSoon: false
            },
            {
                title: "How Long Is the Note?",
                description: "Crotchet, minim or semibreve? Look at the note and name how long it lasts.",
                emoji: "⏱️",
                color: "#e11d48", // Rose accent
                file: "note_lengths.html",
                comingSoon: false
            },
            {
                title: "Step or Skip",
                description: "A step is the very next note; a skip misses one out. Spot them on the keys, then on the stave.",
                emoji: "👣",
                color: "#0ea5e9", // Sky accent
                file: "step_or_skip.html",
                comingSoon: false
            },
            {
                title: "Space Face",
                description: "The treble clef's spaces spell F-A-C-E — learn to name every one, then the lines around them.",
                emoji: "😀",
                color: "#7c3aed", // Violet accent
                file: "space_face.html",
                comingSoon: false
            },
            {
                title: "Together or One by One?",
                description: "Do the notes play at the same time, or one after another? Hear it, see it, then learn melody and harmony.",
                emoji: "🐰",
                color: "#db2777", // Pink accent (Harmony)
                file: "together_or_one_by_one.html",
                comingSoon: false
            },
            {
                title: "Ti-Ti Beats",
                description: "Clap along: one clap or ti-ti? Is the bar full? Crotchets and quavers, by ear and by eye.",
                emoji: "👏",
                color: "#ea580c", // Orange accent (quavers)
                file: "ti_ti_beats.html",
                comingSoon: false
            },
            {
                title: "Moo Clef",
                description: "All Cows Eat Grass! Name the bass clef's spaces (A-C-E-G), then the lines around them.",
                emoji: "🐄",
                color: "#92400e", // Amber/brown accent
                file: "moo_clef.html",
                comingSoon: false
            },
            {
                title: "Face Finder",
                description: "Same F-A-C-E notes as Space Face, now find them for real on a piano keyboard.",
                emoji: "🎹",
                color: "#2563eb", // Blue accent
                file: "face_finder.html",
                comingSoon: false
            },
            {
                title: "Moo Keys",
                description: "Same A-C-E-G notes as Moo Clef, now find them for real on a piano keyboard.",
                emoji: "🎹",
                color: "#dc2626", // Red accent
                file: "moo_keys.html",
                comingSoon: false
            }
            // NOTE (13 Dec 2026): Ear Training Island (ear_island.html),
            // Circle of Fifths Spin (circle_fifths.html) and Mascots'
            // Sandbox Piano (sandbox_piano.html) were removed from this
            // catalogue — the files do not exist yet, so no card should
            // point at them. Re-add an entry here the day its game file
            // lands, with comingSoon: false once its video is live.
        ];

        function hexToRgba(hex, alpha) {
            const h = hex.replace('#','');
            const r = parseInt(h.substring(0,2),16);
            const g = parseInt(h.substring(2,4),16);
            const b = parseInt(h.substring(4,6),16);
            return `rgba(${r},${g},${b},${alpha})`;
        }

        const grid = document.getElementById('games-grid');

        document.querySelectorAll('[data-mascot]').forEach(el => { el.outerHTML = MASCOTS.html(el.dataset.mascot, el.dataset.class); });
        const MODE = window.ARCADE_MODE || 'all';
        const VISIBLE = MODE === 'published' ? GAMES.filter(g => PUBLISHED.includes(g.file) && !g.comingSoon) : GAMES;
        if (MODE === 'published') {
            grid.className = 'flex flex-wrap justify-center gap-8';   // a few cards: centre them
            const foot = document.querySelector('footer');
            if (foot) foot.textContent = '🎶 A new game arrives with every new video - see you next Nugget!';
        }

        VISIBLE.forEach(game => {
            // Build the card
            const card = document.createElement('div');
            card.className = 'card relative p-6 flex flex-col items-center text-center' + (MODE === 'published' ? ' w-full sm:w-80' : '');

            // "Coming Soon" badge
            if (game.comingSoon) {
                const ribbon = document.createElement('div');
                ribbon.className = 'absolute top-4 right-4 bg-yellow-400 text-yellow-950 font-black text-xs px-3 py-1 rounded-full shadow-sm uppercase tracking-wide';
                ribbon.textContent = 'Coming soon';
                card.appendChild(ribbon);
            } else if (typeof GameProgress !== 'undefined') {
                // Completion / progress-toward-completion badge, read from the
                // same localStorage each game itself writes to via
                // GameProgress.stageCleared() - see game-progress.js.
                const gameId = game.file.replace(/\.html?$/i, '');
                const entry = GameProgress.getSummary()[gameId];
                if (entry && entry.completed) {
                    const ribbon = document.createElement('div');
                    ribbon.className = 'absolute top-4 right-4 bg-emerald-500 text-white font-black text-xs px-3 py-1 rounded-full shadow-sm uppercase tracking-wide';
                    ribbon.textContent = '✓ Complete';
                    card.appendChild(ribbon);
                } else if (entry && entry.clefs && (entry.clefs.treble.stagesCleared.length > 0 || entry.clefs.bass.stagesCleared.length > 0)) {
                    // Clef-tracking games (see game-progress.js) only count as
                    // complete once BOTH clefs clear every stage, so the
                    // in-progress badge shows both counts, not one flat total.
                    const ribbon = document.createElement('div');
                    ribbon.className = 'absolute top-4 right-4 bg-white text-slate-700 font-black text-xs px-3 py-1 rounded-full shadow-sm uppercase tracking-wide border-2 border-slate-200 text-right leading-tight';
                    ribbon.innerHTML = `🎼${entry.clefs.treble.stagesCleared.length}/${entry.totalStages || 3}<br>𝄢${entry.clefs.bass.stagesCleared.length}/${entry.totalStages || 3}`;
                    card.appendChild(ribbon);
                } else if (entry && entry.stagesCleared.length > 0) {
                    const ribbon = document.createElement('div');
                    ribbon.className = 'absolute top-4 right-4 bg-white text-slate-700 font-black text-xs px-3 py-1 rounded-full shadow-sm uppercase tracking-wide border-2 border-slate-200';
                    ribbon.textContent = `Stage ${entry.stagesCleared.length}/${entry.totalStages || 3}`;
                    card.appendChild(ribbon);
                }
            }

            // Game Emoji Icon Badge with styled background gradient
            const badge = document.createElement('div');
            badge.className = 'w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-4 shadow-md';
            badge.style.background = `linear-gradient(180deg, ${hexToRgba(game.color, 0.2)}, ${hexToRgba(game.color, 0.55)})`;
            badge.style.border = `3px solid ${game.color}`;
            badge.textContent = game.emoji;
            card.appendChild(badge);

            // Title
            const title = document.createElement('h2');
            title.className = 'text-xl font-bold text-slate-800 mb-2';
            title.textContent = game.title;
            card.appendChild(title);

            // Description
            const p = document.createElement('p');
            p.className = 'text-slate-500 text-sm font-semibold mb-6 flex-grow leading-relaxed';
            p.textContent = game.description;
            card.appendChild(p);

            // Play button link
            const btn = document.createElement('a');
            btn.className = 'play-btn w-full py-3 px-6 rounded-2xl font-extrabold text-white text-md border-b-4 hover:brightness-105 active:scale-95 transition-all' + (game.comingSoon ? ' opacity-50 cursor-not-allowed pointer-events-none' : '');
            btn.textContent = game.comingSoon ? 'Locked' : 'Play Adventure ▶';
            
            // Set dynamic button gradient coloring
            btn.style.background = `linear-gradient(180deg, ${game.color}, ${hexToRgba(game.color, 0.85)})`;
            btn.style.borderColor = hexToRgba(game.color, 0.9);

            if (!game.comingSoon) {
                // Same tab, not target="_blank" - the game replaces this
                // screen, and back-link.js (in every game) is the way back.
                btn.href = game.file;
            } else {
                btn.href = '#';
                btn.addEventListener('click', e => e.preventDefault());
            }
            card.appendChild(btn);

            grid.appendChild(card);
        });
    