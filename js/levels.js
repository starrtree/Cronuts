        // --- Levels ---
        const levels = [
            {
                title: "Dream 1: Insomnia", objective: "Settle the room, calm your mind, then get in bed.", hint: "Nothing in the room can still be buzzing when you try to sleep.", lyric: "i aint really been sleep... since the last time i woke up",
                type: 'tutorial', target: 'B', backgroundColor: '#191970',
                map: ["############", "#..........#", "#.P........#", "#..........#", "#..........#", "#..........#", "#..........#", "#..........#", "############"],
                worldData: [
                    { x: 3, y: 3, char: 'L', type: 'lamp', isInteractable: true, isSleepBlocker: true, isLightOn: true, display: '💡', settledDisplay: '🌙', sleepLabel: 'lamp' },
                    { x: 8, y: 2, char: 'q', type: 'phone', isInteractable: true, isSleepBlocker: true, display: '📱', settledDisplay: '🔕', sleepLabel: 'phone' },
                    { x: 8, y: 4, char: 'u', type: 'blinds', isInteractable: true, isSleepBlocker: true, display: '🪟', settledDisplay: '🌙', sleepLabel: 'blinds' },
                    { x: 5, y: 5, char: 'r', type: 'thought', isInteractable: true, isSleepBlocker: true, display: '💭', settledDisplay: '💤', sleepLabel: 'thoughts' },
                    { x: 7, y: 6, char: 'B', type: 'bed', isInteractable: true, isBed: true, display: '🛏️' }
                ],
                customLegend: { 'L': '💡', 'B': '🛏️' } 
            },
            {
                title: "Dream 2: Sweet Dream", objective: "Collect all 5 cronuts and ride the sugar gusts.", hint: "Wind lanes push you sideways. Golden cronuts trigger Sugar Rush.", lyric: "last time i had a sweet dream i was eating Cronuts,",
                type: 'collect', target: 'C', backgroundColor: '#87CEEB',
                map: [
                    "MMMMMMMMMMMMMMMMM",
                    "M..C....W....C..M",
                    "M.W.....M....W..M",
                    "M....P......C...M",
                    "M..M.....W......M",
                    "M.C....M....W...M",
                    "M....W......M...M",
                    "M......C....W...M",
                    "M.W......M......M",
                    "M....W......W...M",
                    "MMMMMMMMMMMMMMMMM"
                ],
                worldData: [
                    { x: 13, y: 2, char: '*', type: 'sweet_boost', display: '🥐', isMoving: true, path: [{x:13,y:2},{x:11,y:2},{x:11,y:4},{x:13,y:4}], speedMult: 0.35 },
                    { x: 3, y: 8, char: '*', type: 'sweet_boost', display: '🥐', isMoving: true, path: [{x:3,y:8},{x:7,y:8},{x:7,y:6},{x:3,y:6}], speedMult: 0.4 }
                ],
                customLegend: { 'C': '🥐', 'M': '☁️', 'W': '💨' }
            },
            {
                title: "Dream 3: Dying for Love", objective: "Collect 3 hearts before the graveyard swallows them.", hint: "Hearts beat behind the graves, and the ghosts get bolder with every one you touch.", lyric: "last time i had a nightmare, i was dying for love,",
                type: 'lucid_find', target: 'H', danger: 'G', backgroundColor: '#1a0000',
                map: [
                    "#############",
                    "#t...t...t..#",
                    "#...........#",
                    "#..t.....t..#",
                    "#...........#",
                    "#....P......#",
                    "#t.....t....#",
                    "#...........#",
                    "#..t.....t..#",
                    "#...........#",
                    "#############"
                ],
                worldData: [
                    { x: 1, y: 1, char: 'R', isInteractable: true, isHidden: false, trueForm: 'H', display: '❤️' },
                    { x: 9, y: 3, char: 'R', isInteractable: true, isHidden: false, trueForm: 'H', display: '❤️' },
                    { x: 7, y: 6, char: 'R', isInteractable: true, isHidden: false, trueForm: 'H', display: '❤️' },
                    { x: 1, y: 1, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 5, y: 1, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 9, y: 1, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 3, y: 3, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 9, y: 3, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 1, y: 6, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 7, y: 6, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 3, y: 8, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 9, y: 8, char: 't', type: 'grave', isInteractable: false, display: '🪦' },
                    { x: 10, y: 2, char: 'G', isMoving: true, path: [{x:10,y:2},{x:2,y:2}], display: '👻', speedMult: 0.9 },
                    { x: 2, y: 9, char: 'G', isMoving: true, path: [{x:2,y:9},{x:2,y:2}], display: '👿', speedMult: 1.0 },
                    { x: 10, y: 7, char: 'G', isMoving: true, isGhost: true, display: '👻', speedMult: 0.9 },
                    { x: 5, y: 2, char: 'G', isMoving: true, isGhost: true, display: '👿', speedMult: 0.82 }
                ],
                customLegend: { 't': '🪦' }
            },
            {
                title: "Dream 4: Astral Rising", objective: "Ride the astral pull upward and reach your form above.", hint: "Astral orbs freeze the demons for a moment. The current is always pulling you higher.", lyric: "fighting for my life astral body rising above,",
                type: 'lucid_find', target: 'v', danger: 'D', backgroundColor: '#220033', 
                // Walls are 'Z' (Sleep Zs), Moving enemies are 'D' (Demons)
                map: [
                    "BBBBBBBBB",
                    "B.......B",
                    "B.B...B.B",
                    "B...Z...B",
                    "B.......B",
                    "B.Z...Z.B",
                    "B.B...B.B",
                    "B.......B",
                    "B.Z.B.Z.B",
                    "B.......B",
                    "B.B...B.B",
                    "B...Z...B",
                    "B.......B",
                    "B...P...B",
                    "BBBBBBBBB"
                ],
                customLegend: { 'Z': '💤', 'B': '🛏️', 'D': '👿' },
                worldData: [
                    { x: 4, y: 1, char: 'v', isInteractable: true, isHidden: false, trueForm: 'v', display: '✨' },
                    { x: 1, y: 4, char: 'D', isMoving: true, path: [{x:1,y:4},{x:7,y:4}], display: '👿', speedMult: 1.0 },
                    { x: 7, y: 7, char: 'D', isMoving: true, path: [{x:7,y:7},{x:1,y:7}], display: '👿', speedMult: 1.05 },
                    { x: 1, y: 10, char: 'D', isMoving: true, path: [{x:1,y:10},{x:7,y:10}], display: '👿', speedMult: 1.15 },
                    { x: 7, y: 12, char: 'D', isMoving: true, path: [{x:7,y:12},{x:1,y:12}], display: '👿', speedMult: 1.08 },
                    { x: 1, y: 9, char: 'o', type: 'astral_orb', isInteractable: false, display: '🔮' },
                    { x: 7, y: 5, char: 'o', type: 'astral_orb', isInteractable: false, display: '🔮' }
                ]
            },
             // ... [Other levels with their specific legends or relying on globals] ...
             {
                title: "Dream 5: Mirrors", objective: "Navigate the mirror maze and reveal the hidden star.", hint: "Use lucid touch on mirrors—one true reflection glints brighter than the rest.", lyric: "seeing things that i never seen,",
                type: 'lucid_find', target: 'S', backgroundColor: '#E6E8FA',
                map: ["#############", "#.m.m.m.m.m.#", "#...........#", "#.m.m.m.m.m.#", "#.....P.....#", "#.m.m.m.m.m.#", "#...........#", "#.m.m.m.m.m.#", "#############"], worldData: [] 
            },
            {
                title: "Dream 6: Cat-Women", objective: "Track the feline phantoms and reveal Halle Berry.", hint: "Bats patrol the hall. Tag black cats quickly before they reset the room.", lyric: "scary things like Halloween, Cat-women like Halle Berry,",
                type: 'lucid_find', target: 'h', danger: 'b', backgroundColor: '#222', 
                map: ["JJJJJJJJJJJ", "J.c..G..c.J", "J.........J", "J.c..P..c.J", "J.........J", "J.b..c..b.J", "J.........J", "J.c..G..c.J", "JJJJJJJJJJJ"],
                worldData: [{ x: 2, y: 5, char: 'b', isMoving: true, path: [{x:2,y:5},{x:8,y:5}], display: '🦇' }]
            },
            {
                title: "Dream 7: Billie Jean", objective: "Moonwalk the floor and light 10 disco tiles.", hint: "Keep moving after every activation—dancers cross diagonally and punish standing still.", lyric: "BMs like Billie Jean",
                type: 'tile_light_up', outfit: 'mj', danger: 'W', backgroundColor: '#000000',
                map: ["FFFFFFFF", "FFFFFFFF", "FFFFFFFF", "FFFFFFFF", "FFFFFFFF", "FFFFFFFF", "FFFFFFFF", "FFF.P.FF"], 
                worldData: [{ x: 0, y: 0, char: 'W', isMoving: true, path: [{x:0,y:0},{x:7,y:7}], display: '💃🏽' }, { x: 7, y: 0, char: 'W', isMoving: true, path: [{x:7,y:0},{x:0,y:7}], display: '💃🏽' }],
                customLegend: { 'F': '💃🏽' }
            },
            {
                title: "Dream 8: Sandy", objective: "Catch 5 Brandy glasses in the deep-sea dome.", hint: "Hold center, then dash to the lane where the next glass is dropping.", lyric: "underseas drinking brandy... like i’m Sandy",
                type: 'drop_catch', target: 'A', danger: 'Q', backgroundColor: '#1E90FF', 
                map: ["OOOOOOOOOOOOO", "O...........O", "O...AAAAA...O", "O.G.G.G.G.G.O", "O.G.G.G.G.G.O", "O.G.G.T.G.G.O", "O.G.G.G.G.G.O", "O.....P.....O", "OOOOOOOOOOOOO"],
                worldData: [{ x: 6, y: 5, char: 'T', isInteractable: false, display: '🌳' }, { x: 2, y: 6, char: 'Q', isMoving: true, path: [{x:2,y:6},{x:10,y:6},{x:10,y:4},{x:2,y:4}], display: '🐿️' }],
                customLegend: { 'O': '🔮', 'G': '🌳' }
            },
            {
                title: "Dream 9: Hard Knock Life", objective: "Help Annie by finding a ❤️, 🚗, and 👨‍👩‍👧‍👦.", hint: "The maze folds back on itself—grab each memory token, then return to Annie.", lyric: "hard knock like Annie, cuz my heart’ll stop for my family,",
                type: 'fetch_quest', target: 'n', backgroundColor: '#A52A2A', 
                map: ["################", "#.n.........H..#", "#.P..........#.#", "#............#.#", "####.#.#######.#", "#.k..#.........#", "#....######....#", "#.f............#", "################"],
                worldData: [{ x: 2, y: 1, char: 'n', isInteractable: true, isGate: true, display: '👧' }, { x: 12, y: 1, char: 'H', isInteractable: true, isCollectible: true, display: '❤️' }, { x: 2, y: 5, char: 'k', isInteractable: true, isCollectible: true, display: '🚗' }, { x: 2, y: 7, char: 'f', isInteractable: true, isCollectible: true, display: '👨‍👩‍👧‍👦' }],
                questItems: ['H', 'k', 'f'],
            },
            {
                title: "Dream 10: Badman's Cul-de-sac",
                objective: "Snag candy from 6 houses before the patrol catches you.",
                hint: "Loop around blocks and break line-of-sight when the joker starts chasing.",
                lyric: "takin my sweet time like a badman taking some candy,",
                type: 'stealth_collect', target: 'y', danger: 'J', outfit: 'batman', backgroundColor: '#FFA500', timeLimit: 12,
                map: ["................", ".HH..........HH.", "H...y......y...H", "H..y........y..H", "....y......y....", "................", "H......P.......H", "H..y........y..H", ".HH..........HH.", "................"],
                worldData: [{ x: 8, y: 4, char: 'J', isMoving: true, isChaser: true, speedMult: 0.6, display: '🎃' }, { x: 1, y: 1, char: 'H', display: '🏠' }, { x: 14, y: 1, char: 'H', display: '🏠' }, { x: 0, y: 3, char: 'H', display: '🏠' }, { x: 15, y: 3, char: 'H', display: '🏠' }, { x: 0, y: 6, char: 'H', display: '🏠' }, { x: 15, y: 6, char: 'H', display: '🏠' }, { x: 1, y: 8, char: 'H', display: '🏠' }, { x: 14, y: 8, char: 'H', display: '🏠' }],
                customLegend: { 'H': '🏘️' }
            },
            {
                title: "Dream 11: Save Me",
                objective: "Collect proof you're grown (💼, 🚗, 👓), then reach mama.",
                hint: "Your mama waits at the top. Bring all three symbols of independence before talking to her.",
                lyric: "Baby can you please save me? My mama still treat me like a baby...",
                type: 'fetch_quest', target: 'o', backgroundColor: '#3d2b4f',
                map: ["################", "#.....o........#", "#.###.#######..#", "#...#.....#....#", "#...#.P...#.##.#", "#.###.###.#....#", "#...#...#.#.##.#", "#...###.#...#..#", "#k....g....w...#", "################"],
                worldData: [
                    { x: 6, y: 1, char: 'o', isInteractable: true, isGate: true, display: '👵' },
                    { x: 1, y: 8, char: 'k', isInteractable: true, isCollectible: true, display: '🚗' },
                    { x: 6, y: 8, char: 'g', isInteractable: true, isCollectible: true, display: '👓' },
                    { x: 11, y: 8, char: 'w', isInteractable: true, isCollectible: true, display: '💼' }
                ],
                questItems: ['k', 'g', 'w']
            },
            {
                title: "Dream 12: Crazy Driver",
                objective: "Dodge traffic and cross the checkered finish line in any lane.",
                lyric: "Even though I would kill for her, that woman still drive me crazy...",
                type: 'car_runner', target: 'X', outfit: 'car', danger: 'M', hint: "Steer around cars, police and roadblocks. Cross the checkered line in any lane; no interaction needed.", backgroundColor: '#333333', courseHeight: 48, finishRow: 2,
                map: ["|...:...:...:...|","|...:..X:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...:...:...|","|...:...: P :...|","|...:...:...:...|"],
                worldData: [
                     { x: 3, y: 1, char: 'Z', display: '🏁' }, { x: 2, y: 1, char: 'Z', display: '🌠' }, { x: 4, y: 1, char: 'Z', display: '💃🏾' }, { x: 5, y: 1, char: 'Z', display: '💎' }, { x: 3, y: 1, char: 'X', isInteractable: true, display: ' ', trueForm: 'X' },
                     { x: 1, y: 5, char: 'M', isMoving: true, path: [{x:1,y:5},{x:1,y:25}], display: '🚘', speedMult: 1.5 }, { x: 1, y: 15, char: 'M', isMoving: true, path: [{x:1,y:15},{x:1,y:25}], display: '👩🏽‍🍼', speedMult: 1.8 },
                     { x: 5, y: 8, char: 'M', isMoving: true, path: [{x:5,y:8},{x:5,y:25}], display: '🚔', speedMult: 1.2 }, { x: 5, y: 20, char: 'M', isMoving: true, path: [{x:5,y:20},{x:5,y:25}], display: '🙎🏽‍♀️', speedMult: 2.0 },
                     { x: 9, y: 4, char: 'M', isMoving: true, path: [{x:9,y:4},{x:9,y:25}], display: '👩🏽‍🍼', speedMult: 1.6 }, { x: 9, y: 12, char: 'M', isMoving: true, path: [{x:9,y:12},{x:9,y:25}], display: '🚘', speedMult: 1.3 },
                     { x: 13, y: 7, char: 'M', isMoving: true, path: [{x:13,y:7},{x:13,y:25}], display: '🙎🏽‍♀️', speedMult: 1.9 }, { x: 13, y: 18, char: 'M', isMoving: true, path: [{x:13,y:18},{x:13,y:25}], display: '🚔', speedMult: 1.4 },
                ]
            },
            {
                title: "Dream 13: Lost Vision",
                objective: "Cut through the static and spell VISION before darkness settles in.",
                lyric: "won't change even when she's 80, and her eyesight gets hazy...",
                type: 'vision_hangman', hint: "Find V, I, S, I, O, N in the maze. Tap the sparkle button near each correct letter. Wrong letters count as mistakes.", startHint: "Find the letters to spell VISION.", backgroundColor: '#07131d',
                word: 'VISION', mapWidth: 46, mapHeight: 30,
                customLegend: { '#': '' },
                map: [
                    "########################",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#...........P..........#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "#......................#",
                    "########################"
                ],
                worldData: [],
            },
            {
                title: "Dream 14: Navy Surf",
                objective: "Collect 4 surf boosts, dodge wipeouts, then power the shore TV.",
                lyric: "like the ocean waves to the Navy, girl I'm used to getting wavy...",
                type: 'surf_runner', target: 'X', outfit: 'surfer', danger: 'W', hint: "Collect 4 lightning boosts. Move down to surf back for missed boosts. On the beach, move freely to the TV and tap the sparkle button.", backgroundColor: '#0b4f74', boostGoal: 4, courseWidth: 27, courseHeight: 40, shoreRows: 5, currentBands: 11,
                map: [],
                worldData: [
                     { x: 13, y: 2, char: 'X', isInteractable: true, trueForm: 'X', display: '📺', type: 'surf_finish' },
                     { x: 4, y: 31, char: 'A', type: 'surf_boost', display: '⚡' },
                     { x: 21, y: 27, char: 'A', type: 'surf_boost', display: '⚡' },
                     { x: 8, y: 20, char: 'A', type: 'surf_boost', display: '⚡' },
                     { x: 18, y: 13, char: 'A', type: 'surf_boost', display: '⚡' },
                     { x: 13, y: 16, char: 'A', type: 'surf_boost', display: '⚡' },
                     { x: 24, y: 5, char: 'A', type: 'surf_boost', display: '⚡' },
                     { x: 1, y: 7, char: 'W', isMoving: true, path: [{x:1,y:7},{x:25,y:7}], display: '🌊', speedMult: 0.95 },
                     { x: 25, y: 10, char: 'W', isMoving: true, path: [{x:25,y:10},{x:1,y:10}], display: '🪨', speedMult: 1.0 },
                     { x: 1, y: 14, char: 'W', isMoving: true, path: [{x:1,y:14},{x:25,y:14}], display: '🦈', speedMult: 1.18 },
                     { x: 25, y: 18, char: 'W', isMoving: true, path: [{x:25,y:18},{x:1,y:18}], display: '🌊', speedMult: 1.08 },
                     { x: 1, y: 22, char: 'W', isMoving: true, path: [{x:1,y:22},{x:25,y:22}], display: '🪨', speedMult: 1.05 },
                     { x: 25, y: 26, char: 'W', isMoving: true, path: [{x:25,y:26},{x:1,y:26}], display: '🦈', speedMult: 1.22 },
                     { x: 1, y: 30, char: 'W', isMoving: true, path: [{x:1,y:30},{x:25,y:30}], display: '🌊', speedMult: 1.15 },
                     { x: 25, y: 34, char: 'W', isMoving: true, path: [{x:25,y:34},{x:1,y:34}], display: '🪨', speedMult: 1.12 }
                ],
                customLegend: { '|': '', 'A': '⚡', 'W': '' }
            },
            {
                title: "Dream 15: Sacred",
                objective: "Choose with conviction: yes or no.",
                lyric: "yes or no not a maybe, gotta make sure cuz its sacred,",
                type: 'lucid_choice',
                hint: "Maybe is the trap. Trust your gut and commit.",
                backgroundColor: '#FFFFFF', 
                map: ["WWWWWWWWWWWW", "W..........W", "W....P.....W", "W..........W", "W....?.....W", "W..........W", "W.Y......N.W", "WWWWWWWWWWWW"],
                worldData: [ { x: 2, y: 6, char: 'Y', isInteractable: true, trueForm: 'S', display: '✔️' }, { x: 9, y: 6, char: 'N', isInteractable: true, trueForm: 'D', display: '❌' } ]
            },
            {
                title: "Dream 16: No Faking",
                objective: "Expose the one real diamond hidden in a vault of fakes.",
                lyric: "not a big fan of faking,",
                type: 'lucid_find', target: 'd', hint: "Most gems are traps. Scan the pattern, then commit to one.", backgroundColor: '#FFD700', 
                map: ["WWWWWWWWWWWWWW", "W.d.....P....W", "W............W", "W....d....d..W", "W............W", "W.d......d...W", "W............W", "W....d....d..W", "WWWWWWWWWWWWWW"],
                 worldData: [
                    { x: 2, y: 1, char: 'd', isInteractable: true, isHidden: false, trueForm: 'x', display: '💎' }, { x: 5, y: 3, char: 'd', isInteractable: true, isHidden: false, trueForm: 'x', display: '💎' },
                    { x: 10, y: 3, char: 'd', isInteractable: true, isHidden: false, trueForm: 'x', display: '💎' }, { x: 2, y: 5, char: 'd', isInteractable: true, isHidden: false, trueForm: 'x', display: '💎' },
                    { x: 9, y: 5, char: 'd', isInteractable: true, isHidden: false, trueForm: 'x', display: '💎' }, { x: 5, y: 7, char: 'd', isInteractable: true, isHidden: false, trueForm: 'x', display: '💎' },
                    { x: 10, y: 7, char: 'd', isInteractable: true, isHidden: false, trueForm: 'd', display: '💎' },
                ]
            },
            {
                title: "Dream 17: Big Plans",
                objective: "Work the loop, stack cash, and invest bigger than your safety net.",
                lyric: "gotta lotta big plans i been making, and big bands im creating,",
                type: 'investment_run', target: 'S', hint: "Work spawns paychecks, home stores safety, and star grows your future. Beat your home stash.", backgroundColor: '#228B22', paycheckEvery: 2, investGoal: 5, 
                map: ["WWWWWWWWWWWW", "W.O........W", "W..........W", "W...P......W", "W..........W", "W.B......H.W", "W..........W", "W....I.....W", "WWWWWWWWWWWW"],
                 worldData: [
                     { x: 2, y: 1, char: 'O', isInteractable: true, display: '🏢', type: 'office' },
                     { x: 2, y: 5, char: 'B', isInteractable: true, display: '🏦', type: 'bank' },
                     { x: 9, y: 5, char: 'H', isInteractable: true, display: '🏠', type: 'home' },
                     { x: 5, y: 7, char: 'S', isInteractable: true, display: '🌟', type: 'invest' },
                     { x: 4, y: 7, char: 'z', display: '🎵' }, { x: 6, y: 7, char: 'z', display: '💻' }, { x: 5, y: 6, char: 'z', display: '🎨' }, { x: 5, y: 8, char: 'z', display: '💼' }
                ],
                customLegend: { '$': '💵' }
            },
            {
                title: "Dream 18: Manifest",
                objective: "Awaken 5 sparks and paint 90 dream-tiles to manifest a new reality.",
                lyric: "manifesting new realities from my limitless imagination,",
                type: 'mind_manifest', target: 'S', hint: "Paint enough reality, gather every spark, then step through the portal you create.", backgroundColor: '#120f2d', realityGoal: 90, requiredSparks: 5,
                customLegend: { 'x': '', '#': '' },
                map: [
                    "##################",
                    "#................#",
                    "#....xx....xx....#",
                    "#................#",
                    "#..x..........x..#",
                    "#................#",
                    "#.......P........#",
                    "#................#",
                    "#..x..........x..#",
                    "#................#",
                    "#....xx....xx....#",
                    "#................#",
                    "#................#",
                    "##################"
                ],
                worldData: [
                    { x: 2, y: 2, char: 'a', isInteractable: true, type: 'mind_spark', display: '🎵', label: 'Rhythm', trailColor: '#ff6b6b' },
                    { x: 15, y: 2, char: 'b', isInteractable: true, type: 'mind_spark', display: '🎨', label: 'Color', trailColor: '#ffd166' },
                    { x: 3, y: 11, char: 'c', isInteractable: true, type: 'mind_spark', display: '💡', label: 'Idea', trailColor: '#48dbfb' },
                    { x: 14, y: 11, char: 'd', isInteractable: true, type: 'mind_spark', display: '🎬', label: 'Story', trailColor: '#8cff98' },
                    { x: 9, y: 6, char: 'e', isInteractable: true, type: 'mind_spark', display: '🧠', label: 'Focus', trailColor: '#c39bff' },
                    { x: 8, y: 3, char: 'p', isInteractable: false, type: 'mind_portal', display: '🌌', trueForm: 'S' }
                ]
            },
            {
                title: "Dream 19: Ascension",
                objective: "Walk into the future and touch the star beneath AMAZING.",
                lyric: "this life's so ____",
                type: 'ascension', target: 'X', backgroundColor: '#87CEFA', 
                map: ["..........", "..........", "..........", "..........", "..........", "..........", "..........", "..........", "....P.....", ".........."],
                worldData: [ { x: 4, y: 2, char: 'X', isInteractable: true, display: '✨', trueForm: 'X' } ]
            }
        ];

